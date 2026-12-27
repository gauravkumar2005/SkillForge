"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace("www.", "");
    let id = null;

    if (host === "youtu.be") {
      id = parsed.pathname.slice(1);
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname === "/watch") {
        id = parsed.searchParams.get("v");
      } else if (
        parsed.pathname.startsWith("/embed/") ||
        parsed.pathname.startsWith("/shorts/")
      ) {
        id = parsed.pathname.split("/")[2];
      }
    }

    if (!id || !/^[\w-]{11}$/.test(id)) return null;
    return `https://www.youtube-nocookie.com/embed/${id}`;
  } catch {
    return null;
  }
}

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const [data, setData] = useState(null);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function loadCourse() {
    try {
      const res = await fetch(`/api/my-courses/${courseId}`);
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not load this course.");
      } else {
        setData(json);
      }
    } catch {
      setError("Could not reach the server.");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadCourse();
  }, [courseId]);

  async function callApi(method) {
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/my-courses", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });
      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || "Something went wrong.");
      } else {
        await loadCourse();
      }
    } catch {
      setError("Could not reach the server.");
    }
    setBusy(false);
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading course...</p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 px-6">
        <p className="text-red-600">{error || "Course not found."}</p>
        <Link href="/all-courses" className="text-blue-600 font-medium hover:underline">
          ← Back to all courses
        </Link>
      </main>
    );
  }

  const { course, enrolled, completedLessons, lessonDetails } = data;
  const progress = Math.round((completedLessons / course.lessons) * 100);
  const done = completedLessons >= course.lessons;
  const lessons = Array.from({ length: course.lessons }, (_, i) => i + 1);

  const detailsByNumber = {};
  lessonDetails.forEach((item) => {
    detailsByNumber[item.position] = item;
  });

  const currentNumber = selected ?? Math.min(completedLessons + 1, course.lessons);
  const currentDetail = detailsByNumber[currentNumber];
  const embedUrl = enrolled ? getYouTubeEmbedUrl(currentDetail?.videoUrl) : null;

  function watchLesson(number) {
    setSelected(number);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-blue-600 text-white py-14 px-6">
        <div className="max-w-5xl mx-auto">
          <Link href="/my-courses" className="text-blue-100 text-sm hover:underline">
            ← My courses
          </Link>
          <h1 className="text-4xl font-bold mt-4">{course.title}</h1>
          <p className="mt-3 text-blue-100">
            Instructor: {course.instructor} · {course.lessons} Lessons
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto text-black px-6 py-10">
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Video player */}
        {enrolled && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              Lesson {currentNumber}
              {currentDetail?.title ? `: ${currentDetail.title}` : ""}
            </h2>

            {embedUrl ? (
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-md">
                <iframe
                  key={embedUrl}
                  src={embedUrl}
                  title={currentDetail?.title || `Lesson ${currentNumber}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-500">
                No video has been added for this lesson yet.
              </div>
            )}
          </div>
        )}

        {/* Progress or enroll box */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          {enrolled ? (
            <>
              <div className="flex justify-between text-sm mb-2">
                <span>Your progress</span>
                <span>
                  {completedLessons} / {course.lessons} lessons · {progress}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              {done && (
                <p className="mt-4 text-green-700 font-medium">
                  Course completed. Well done!
                </p>
              )}
            </>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-gray-600">
                Enroll to start this course and watch the lessons.
              </p>
              <button
                onClick={() => callApi("POST")}
                disabled={busy}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-60"
              >
                {busy ? "Enrolling..." : "Enroll Now"}
              </button>
            </div>
          )}
        </div>

        {/* Lessons */}
        <h2 className="text-2xl font-bold mb-5">Lessons</h2>

        <div className="space-y-3">
          {lessons.map((number) => {
            const isDone = enrolled && number <= completedLessons;
            const isNext = enrolled && number === completedLessons + 1;
            const unlocked = isDone || isNext;
            const detail = detailsByNumber[number];
            const hasVideo = Boolean(getYouTubeEmbedUrl(detail?.videoUrl));
            const isCurrent = enrolled && number === currentNumber;

            return (
              <div
                key={number}
                className={
                  isCurrent
                    ? "bg-white rounded-xl border border-blue-400 px-5 py-4 flex items-center justify-between gap-4"
                    : "bg-white rounded-xl border border-gray-200 px-5 py-4 flex items-center justify-between gap-4"
                }
              >
                <div className="flex items-center gap-4">
                  <div
                    className={
                      isDone
                        ? "w-9 h-9 shrink-0 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold"
                        : isNext
                        ? "w-9 h-9 shrink-0 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold"
                        : "w-9 h-9 shrink-0 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold"
                    }
                  >
                    {isDone ? "✓" : number}
                  </div>
                  <span className={isDone ? "text-gray-500" : "text-gray-900"}>
                    {detail?.title || `Lesson ${number}`}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {enrolled && !unlocked && (
                    <span className="text-sm text-gray-400">Locked</span>
                  )}

                  {unlocked && hasVideo && !isCurrent && (
                    <button
                      onClick={() => watchLesson(number)}
                      className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-50"
                    >
                      Watch
                    </button>
                  )}

                  {isNext && (
                    <button
                      onClick={() => callApi("PATCH")}
                      disabled={busy}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-60"
                    >
                      {busy ? "Saving..." : "Mark as complete"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}