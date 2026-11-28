import type { MouseEvent } from "react";
import type { Lesson, LessonSummary } from "../curriculum/schema.ts";

export const publicSite = "https://nvimpro.com/";
const referenceDescription =
  "Searchable Vim, Neovim, and NvChad command cheat sheet with 215+ shortcuts for modes, motions, text objects, macros, LSP, Telescope, NvimTree, and Git.";

export function lessonPath(lesson: Pick<LessonSummary, "index" | "id">) {
  return lesson.index === 0 ? "" : `lessons/${lesson.id}/`;
}

export function lessonMetadata(
  summary: LessonSummary,
  lesson: Pick<Lesson, "summary">,
) {
  const isReference = summary.kind === "reference";
  const keyHint = isReference ? "" : summary.keys.slice(0, 4).join(", ");
  const keySuffix = keyHint ? ` (${keyHint})` : "";
  const title = isReference
    ? "Vim, Neovim & NvChad Cheat Sheet (215+ Commands) | NvimPro"
    : `${summary.title}${keySuffix} — ${summary.group} | NvimPro`;
  const description = isReference
    ? referenceDescription
    : `${lesson.summary}${keyHint ? ` Practice ${keyHint} interactively in NvimPro's browser-based Vim & Neovim trainer.` : ""}`;

  return {
    title,
    description,
    canonical: publicSite + lessonPath(summary),
    image: `${publicSite}og-image.png`,
  };
}

export function followLesson(
  event: MouseEvent<HTMLAnchorElement>,
  select: () => void,
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  event.preventDefault();
  select();
}
