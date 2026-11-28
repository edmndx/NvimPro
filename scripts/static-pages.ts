import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Plugin } from "vite";
import {
  lessonMetadata,
  lessonPath,
  publicSite,
} from "../src/course/lessonPages.ts";
import {
  lessonSummaries,
  groups,
} from "../src/curriculum/catalog.generated.ts";
import { enhanceLessonContent } from "../src/curriculum/contentEnhancements.ts";
import type { CurriculumModule } from "../src/curriculum/schema.ts";
import { referenceSections } from "../src/referenceSections.ts";

const entities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};
const escape = (text: string) => text.replace(/[&<>"]/g, (c) => entities[c]);

export function staticPages(): Plugin {
  let base: string;
  let root: string;

  return {
    name: "nvimpro-static-pages",
    apply: "build",
    configResolved(config) {
      base = config.base;
      root = config.root;
    },
    async writeBundle({ dir }) {
      if (!dir)
        throw new Error("Static pages require a Vite output directory.");

      const template = await readFile(join(dir, "index.html"), "utf8");
      const page = (head: string, content: string) =>
        template
          .replace(/<!-- page-head -->[\s\S]*?<!-- \/page-head -->/, () => head)
          .replace("<!-- page-content -->", () => content);
      const lessonLink = (lesson: (typeof lessonSummaries)[number]) =>
        `<a href="${escape(base + lessonPath(lesson))}">${escape(lesson.title)}</a>`;
      const listItem = (content: string) => `<li>${content}</li>`;
      const directory = `<nav class="lesson-copy" aria-label="Course lessons">${groups
        .map(
          (group) =>
            `<h2>${escape(group)}</h2><ul>${lessonSummaries
              .filter((lesson) => lesson.group === group)
              .map((lesson) => listItem(lessonLink(lesson)))
              .join("")}</ul>`,
        )
        .join("")}</nav>`;

      const moduleIds = [
        ...new Set(lessonSummaries.map(({ moduleId }) => moduleId)),
      ];
      const modules = await Promise.all(
        moduleIds.map(async (moduleId) => {
          const path = join(
            root,
            "src",
            "curriculum",
            "categories",
            `${moduleId}.ts`,
          );
          const module: CurriculumModule = await import(
            pathToFileURL(path).href
          );
          return module.default;
        }),
      );
      const lessons = new Map(
        modules.flat().map((lesson) => [lesson.id, lesson]),
      );
      const lessonsByGroup = new Map<
        string,
        (typeof lessonSummaries)[number][]
      >();
      for (const item of lessonSummaries) {
        const list = lessonsByGroup.get(item.group) ?? [];
        list.push(item);
        lessonsByGroup.set(item.group, list);
      }
      const lastmod = "2026-12-24";
      const canonicals: string[] = [];

      for (const summary of lessonSummaries) {
        const source = lessons.get(summary.id);
        if (!source)
          throw new Error(`Missing lesson content for ${summary.id}`);
        const lesson = enhanceLessonContent(source);
        const { title, description, canonical, image } = lessonMetadata(
          summary,
          lesson,
        );
        const groupLessons = lessonsByGroup.get(summary.group) ?? [summary];
        const groupEntryUrl = publicSite + lessonPath(groupLessons[0]);
        const jsonLd = JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement:
                summary.index === 0
                  ? [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "NvimPro",
                        item: publicSite,
                      },
                    ]
                  : [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "NvimPro",
                        item: publicSite,
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: summary.group,
                        item: groupEntryUrl,
                      },
                      {
                        "@type": "ListItem",
                        position: 3,
                        name: summary.title,
                        item: canonical,
                      },
                    ],
            },
            {
              "@type": "LearningResource",
              name: lesson.title,
              description,
              url: canonical,
              isAccessibleForFree: true,
              inLanguage: "en",
              learningResourceType:
                summary.kind === "reference"
                  ? "Command Reference"
                  : "Interactive Tutorial",
              teaches: summary.keys.join(", "),
              isPartOf: {
                "@type": "Course",
                name: "NvimPro Interactive Vim, Neovim & NvChad Course",
                url: publicSite,
              },
            },
          ],
        }).replace(/</g, "\\u003c");

        const head = [
          `<title>${escape(title)}</title>`,
          `<meta name="description" content="${escape(description)}">`,
          `<link rel="canonical" href="${escape(canonical)}">`,
          '<meta property="og:type" content="website">',
          '<meta property="og:site_name" content="NvimPro">',
          ...Object.entries({ title, description, url: canonical, image }).map(
            ([name, value]) =>
              `<meta property="og:${name}" content="${escape(value)}">`,
          ),
          '<meta property="og:image:width" content="1200">',
          '<meta property="og:image:height" content="630">',
          '<meta name="twitter:card" content="summary_large_image">',
          `<meta name="twitter:title" content="${escape(title)}">`,
          `<meta name="twitter:description" content="${escape(description)}">`,
          `<meta name="twitter:image" content="${escape(image)}">`,
          `<script type="application/ld+json">${jsonLd}</script>`,
        ].join("\n    ");

        const keyBadges =
          summary.kind !== "reference" && lesson.keys.length
            ? `<p><strong>Keys practiced:</strong> ${lesson.keys
                .map((k) => `<kbd>${escape(k)}</kbd>`)
                .join(" ")}</p>`
            : "";
        const taskBlock =
          summary.kind === "practice" && lesson.task
            ? `<h2>Practice goal</h2><p>${escape(lesson.task)}</p>`
            : "";
        const tipBlock =
          summary.kind !== "reference" && lesson.tip
            ? `<h2>Tip</h2><p>${escape(lesson.tip)}</p>`
            : "";
        const mistakeBlock =
          summary.kind !== "reference" && lesson.commonMistake
            ? `<h2>Common mistake</h2><p>${escape(lesson.commonMistake)}</p>`
            : "";

        const body =
          summary.kind === "reference"
            ? `<p class="lead">${escape(description)}</p>${referenceSections
                .map(
                  ({ title, rows }) =>
                    `<section><h2>${escape(title)}</h2><dl>${rows
                      .map(
                        ([label, keys]) =>
                          `<dt>${escape(label)}</dt><dd><kbd>${escape(keys)}</kbd></dd>`,
                      )
                      .join("")}</dl></section>`,
                )
                .join("")}`
            : [
                `<p class="lead">${escape(lesson.summary)}</p>`,
                lesson.detail === lesson.summary
                  ? ""
                  : `<p>${escape(lesson.detail)}</p>`,
                keyBadges,
                taskBlock,
                lesson.reviewItems?.length
                  ? `<ul>${lesson.reviewItems
                      .map(({ key, description }) =>
                        listItem(
                          `<kbd>${escape(key)}</kbd> ${escape(description)}`,
                        ),
                      )
                      .join("")}</ul>`
                  : "",
                tipBlock,
                mistakeBlock,
              ].join("");

        const adjacent = [
          lessonSummaries[summary.index - 1],
          lessonSummaries[summary.index + 1],
        ]
          .filter(Boolean)
          .map((lesson) => listItem(lessonLink(lesson)))
          .join("");
        const siblings = groupLessons
          .filter((item) => item.id !== summary.id)
          .map((item) => listItem(lessonLink(item)))
          .join("");
        const siblingBlock = siblings
          ? `<h2>More in ${escape(summary.group)}</h2><ul>${siblings}</ul>`
          : "";
        const navigation =
          summary.index === 0
            ? directory
            : `<nav class="lesson-copy" aria-label="Adjacent lessons"><ul>${adjacent}</ul>${siblingBlock}<p><a href="${escape(base)}">All lessons</a></p></nav>`;
        const html = page(
          head,
          `<main class="lesson-content"><article class="lesson-copy"><h1>${escape(lesson.title)}</h1>${body}</article>${navigation}</main>`,
        );
        const lessonDir = join(dir, "lessons", summary.id);
        await mkdir(lessonDir, { recursive: true });
        await writeFile(join(lessonDir, "index.html"), html);
        if (summary.index === 0) await writeFile(join(dir, "index.html"), html);
        canonicals.push(canonical);
      }

      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...canonicals.map(
          (url) =>
            `  <url><loc>${escape(url)}</loc><lastmod>${lastmod}</lastmod></url>`,
        ),
        "</urlset>\n",
      ].join("\n");
      const notFound = page(
        '<title>Lesson not found | NvimPro</title>\n    <meta name="robots" content="noindex">',
        `<main class="lesson-content"><section class="lesson-copy"><h1>Lesson not found</h1><p><a href="${escape(base)}">Return to the course</a></p></section></main>`,
      ).replace(/<script\b[^>]*><\/script>/g, "");

      await Promise.all([
        writeFile(join(dir, "sitemap.xml"), sitemap),
        writeFile(join(dir, "404.html"), notFound),
      ]);
      if (base === "/") {
        await writeFile(
          join(dir, "robots.txt"),
          `User-agent: *\nAllow: /\nSitemap: ${publicSite}sitemap.xml\n`,
        );
      }
    },
  };
}
