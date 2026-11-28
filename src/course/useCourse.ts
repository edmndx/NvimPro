import { useCallback, useEffect, useState } from "react";
import {
  lessonSummaries,
  loadLesson,
  prefetchLesson,
  type Lesson,
} from "../curriculum";
import { lessonMetadata, lessonPath } from "./lessonPages";
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function lessonIndexFromPath() {
  try {
    const id = decodeURIComponent(
      window.location.pathname
        .slice(basePath.length)
        .replace(/^\/lessons\/?/, "")
        .replace(/\/(?:index\.html)?$/, ""),
    );
    const index = lessonSummaries.findIndex((lesson) => lesson.id === id);
    return index >= 0 ? index : 0;
  } catch {
    return 0;
  }
}

export function useCourse() {
  const [current, setCurrent] = useState(lessonIndexFromPath);
  const [loadedLesson, setLesson] = useState<Lesson | null>(null);
  const [loadError, setLoadError] = useState("");
  const summary = lessonSummaries[current];
  const lesson = loadedLesson?.id === summary.id ? loadedLesson : null;

  const selectLesson = useCallback((index: number) => {
    const safeIndex = Math.max(0, Math.min(lessonSummaries.length - 1, index));
    setCurrent(safeIndex);
    const path =
      import.meta.env.BASE_URL + lessonPath(lessonSummaries[safeIndex]);
    if (window.location.pathname !== path)
      window.history.pushState({}, "", path);
    window.scrollTo(0, 0);
  }, []);

  const requestLesson = useCallback(() => {
    let active = true;
    setLesson(null);
    setLoadError("");
    loadLesson(summary.id)
      .then((loaded) => {
        if (!active) return;
        setLesson(loaded);
        const next = lessonSummaries[current + 1];
        if (next) window.setTimeout(() => prefetchLesson(next.id), 0);
      })
      .catch(() => {
        if (active)
          setLoadError(
            "This lesson could not be loaded. Check the connection and try again.",
          );
      });
    return () => {
      active = false;
    };
  }, [current, summary.id]);

  useEffect(() => {
    const restore = () => {
      setCurrent(lessonIndexFromPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  useEffect(requestLesson, [requestLesson]);

  useEffect(() => {
    if (!lesson) return;
    const { title, description, canonical } = lessonMetadata(summary, lesson);
    document.title = title;
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonical);
    for (const [selector, value] of [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
      ['meta[property="og:url"]', canonical],
      ['meta[name="twitter:title"]', title],
      ['meta[name="twitter:description"]', description],
    ]) {
      document.querySelector(selector)?.setAttribute("content", value);
    }
  }, [summary, lesson]);

  return { current, summary, lesson, loadError, selectLesson, requestLesson };
}
