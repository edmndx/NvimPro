import { lazy, Suspense, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { lessonSummaries } from "./curriculum";
import { followLesson, lessonPath } from "./course/lessonPages";
import { useCourse } from "./course/useCourse";
import { Brand, Sidebar } from "./components/Sidebar";

const Trainer = lazy(() =>
  import("./components/Trainer").then((module) => ({
    default: module.Trainer,
  })),
);
const CommandReference = lazy(() =>
  import("./components/CommandReference").then((module) => ({
    default: module.CommandReference,
  })),
);
const ConceptVisual = lazy(() =>
  import("./components/LessonPage").then((module) => ({
    default: module.ConceptVisual,
  })),
);
const LessonFollowUp = lazy(() =>
  import("./components/LessonPage").then((module) => ({
    default: module.LessonFollowUp,
  })),
);
const LessonKeyGuide = lazy(() =>
  import("./components/LessonPage").then((module) => ({
    default: module.LessonKeyGuide,
  })),
);

function Course() {
  const { current, summary, lesson, loadError, selectLesson, requestLesson } =
    useCourse();
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 900);
  const [searchQuery, setSearchQuery] = useState("");
  const isReference = summary.kind === "reference";
  const isReview = summary.kind === "review";
  const previous = current > 0 ? lessonSummaries[current - 1] : undefined;
  const next = lessonSummaries[current + 1];
  return (
    <div
      className={`course ${sidebarOpen ? "sidebar-open" : "sidebar-hidden"}`}
    >
      {sidebarOpen && (
        <>
          <Sidebar
            current={current}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onClose={() => setSidebarOpen(false)}
            onSelect={(index) => {
              selectLesson(index);
              if (window.innerWidth <= 900) setSidebarOpen(false);
            }}
          />
          <div className="side-scrim" onClick={() => setSidebarOpen(false)} />
        </>
      )}
      <div className="sidebar-toggle-area">
        <button
          type="button"
          className="sidebar-toggle"
          aria-label={sidebarOpen ? "Hide lessons" : "Open lessons"}
          title={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
          aria-expanded={sidebarOpen}
          aria-controls={sidebarOpen ? "course-sidebar" : undefined}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          {sidebarOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
        </button>
      </div>
      <main className="lesson-main">
        <header className="course-head">
          <div className="course-brand">
            <Brand />
          </div>
          <div className="course-path">
            <BookOpen size={16} />
            <span>{summary.group}</span>
            <b>/</b>
            <span>{summary.title}</span>
          </div>
        </header>
        <article
          className={`lesson-content ${isReference ? "reference-page" : ""} ${isReview ? "review-page" : ""}`}
        >
          {!lesson && !loadError && (
            <section
              className="lesson-loading"
              aria-live="polite"
              aria-busy="true"
            >
              <h1>{summary.title}</h1>
              <p>Loading lesson…</p>
            </section>
          )}
          {loadError && (
            <section className="lesson-loading" role="alert">
              <h1>{summary.title}</h1>
              <p>{loadError}</p>
              <button
                type="button"
                onClick={() => {
                  requestLesson();
                }}
              >
                Retry
              </button>
            </section>
          )}
          {lesson && (
            <Suspense
              fallback={
                <div className="lesson-loading" aria-busy="true">
                  Preparing lesson…
                </div>
              }
            >
              <>
                {!isReference && (
                  <div className="lesson-copy">
                    <h1>{lesson.title}</h1>
                    <p className="lead">{lesson.summary}</p>
                    {lesson.detail !== lesson.summary && <p>{lesson.detail}</p>}
                    <ConceptVisual lesson={lesson} />
                    <LessonKeyGuide lesson={lesson} />
                  </div>
                )}
                {isReference ? (
                  <CommandReference title={summary.title} query={searchQuery} />
                ) : (
                  !isReview && (
                    <Suspense
                      fallback={
                        <div className="lesson-loading" aria-busy="true">
                          Loading trainer…
                        </div>
                      }
                    >
                      <Trainer lesson={lesson} />
                    </Suspense>
                  )
                )}
                {!isReference && <LessonFollowUp lesson={lesson} />}
              </>
            </Suspense>
          )}
          <nav className="lesson-nav" aria-label="Adjacent lessons">
            <a
              href={
                previous
                  ? import.meta.env.BASE_URL + lessonPath(previous)
                  : undefined
              }
              aria-disabled={previous ? undefined : true}
              onClick={
                previous
                  ? (event) =>
                      followLesson(event, () => selectLesson(previous.index))
                  : undefined
              }
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span className="nav-copy">
                <small>Previous lesson</small>
                <b>{previous?.title}</b>
              </span>
            </a>
            <a
              className="next"
              href={
                next ? import.meta.env.BASE_URL + lessonPath(next) : undefined
              }
              aria-disabled={next ? undefined : true}
              onClick={
                next
                  ? (event) =>
                      followLesson(event, () => selectLesson(next.index))
                  : undefined
              }
            >
              <span className="nav-copy">
                <small>Next lesson</small>
                <b>{next?.title}</b>
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </nav>
        </article>
      </main>
    </div>
  );
}

export default function App() {
  return <Course />;
}
