"use client";

import { useState, useEffect } from "react";

export default function MyCoursesPage() {
  const [enrolled, setEnrolled] = useState([]);
  const [available, setAvailable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");

  async function loadCourses() {
    try {
      const res = await fetch("/api/my-courses");
      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not load your courses.");
      } else {
        setEnrolled(data.enrolled);
        setAvailable(data.available);
      }
    } catch {
      setError("Could not reach the server.");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadCourses();
  }, []);

  async function callApi(method, courseId) {
    setError("");
    setBusyId(courseId);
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
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
      } else {
        await loadCourses();
      }
    } catch {
      setError("Could not reach the server.");
    }
    setBusyId("");
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading your courses...</p>
      </main>
    );
  }

  const completedCount = enrolled.filter((c) => c.progress === 100).length;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-blue-600 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">My Courses</h1>
          <p className="mt-3 text-blue-100">
            Track your progress and continue learning.
          </p>
        </div>
      </section>

      {/* Error */}
      {error && (
        <div className="max-w-7xl mx-auto px-6 pt-6">
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        </div>
      )}

      {/* Stats */}
      <section className="max-w-7xl mx-auto text-black px-6 py-10">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-gray-500">Enrolled Courses</h3>
            <p className="text-3xl text-blue-600 font-bold mt-2">{enrolled.length}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-gray-500">Completed</h3>
            <p className="text-3xl text-blue-600 font-bold mt-2">{completedCount}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-gray-500">Certificates</h3>
            <p className="text-3xl text-blue-600 font-bold mt-2">{completedCount}</p>
          </div>
        </div>
      </section>

      {/* Enrolled courses */}
      <section className="max-w-7xl mx-auto text-black px-6 pb-12">
        <h2 className="text-3xl font-bold mb-8">Continue Learning</h2>

        {enrolled.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center text-gray-500">
            You have not enrolled in any course yet. Pick one from the list below.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {enrolled.map((course) => {
              const done = course.progress === 100;
              return (
                <div
                  key={course.courseId}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
                >
                  <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600"></div>

                  <div className="p-6">
                    <h3 className="text-2xl font-semibold mb-2">{course.title}</h3>

                    <p className="text-gray-500 mb-4">
                      Instructor: {course.instructor}
                    </p>

                    <div className="flex justify-between text-sm mb-2">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-3 mb-5">
                      <div
                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">
                        {course.completedLessons} / {course.lessons} Lessons
                      </span>

                      <button
                        onClick={() => callApi("PATCH", course.courseId)}
                        disabled={done || busyId === course.courseId}
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-60 disabled:hover:bg-blue-600"
                      >
                        {done
                          ? "Completed"
                          : busyId === course.courseId
                          ? "Saving..."
                          : "Complete next lesson"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Available courses */}
      {available.length > 0 && (
        <section className="max-w-7xl mx-auto text-black px-6 pb-16">
          <h2 className="text-3xl font-bold mb-8">Explore More Courses</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {available.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-xl font-semibold">{course.title}</h3>
                  <p className="text-gray-500 mt-1">
                    {course.instructor} · {course.lessons} Lessons
                  </p>
                </div>

                <button
                  onClick={() => callApi("POST", course.id)}
                  disabled={busyId === course.id}
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-60 shrink-0"
                >
                  {busyId === course.id ? "Enrolling..." : "Enroll"}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}