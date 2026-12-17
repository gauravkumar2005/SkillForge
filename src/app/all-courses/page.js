"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AllCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");

  async function loadCourses() {
    try {
      const res = await fetch("/api/all-courses");
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not load courses.");
      } else {
        setCourses(data.courses);
      }
    } catch {
      setError("Could not reach the server.");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadCourses();
  }, []);

  async function handleEnroll(courseId) {
    setError("");
    setBusyId(courseId);
    try {
      const res = await fetch("/api/my-courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });
      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not enroll. Please try again.");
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
        <p className="text-gray-500">Loading courses...</p>
      </main>
    );
  }

  const query = search.trim().toLowerCase();
  const filtered = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(query) ||
      course.instructor.toLowerCase().includes(query)
  );

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-blue-600 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl text-center font-bold">All Courses</h1>
          <p className="mt-3 text-blue-100 text-center">
            Pick a course and start building your skills today.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto text-black px-6 py-10">
        {/* Search and link to My Courses */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by course or instructor"
            aria-label="Search courses"
            className="w-full sm:max-w-md px-4 py-3 border border-gray-300 rounded-lg outline-none bg-white text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <Link
            href="/my-courses"
            className="text-blue-600 font-medium hover:underline"
          >
            Go to My Courses →
          </Link>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <p className="text-gray-500 mb-6">
          Showing {filtered.length} of {courses.length} courses
        </p>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center text-gray-500">
            No course matches your search.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-40 bg-gradient-to-r from-blue-500 to-indigo-600"></div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{course.title}</h3>

                  <p className="text-gray-500">Instructor: {course.instructor}</p>
                  <p className="text-gray-500 mb-5">{course.lessons} Lessons</p>

                  {course.enrolled ? (
                    <Link
                      href="/my-courses"
                      className="block text-center w-full bg-green-50 text-green-700 border border-green-200 px-5 py-2 rounded-lg font-medium hover:bg-green-100 transition"
                    >
                      Enrolled · Continue
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleEnroll(course.id)}
                      disabled={busyId === course.id}
                      className="w-full bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-60 transition"
                    >
                      {busyId === course.id ? "Enrolling..." : "Enroll Now"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}