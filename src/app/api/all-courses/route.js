import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getSessionUserId } from "../../../lib/session";

export async function GET() {
  try {
    const userId = await getSessionUserId();

    const courses = await prisma.course.findMany({
      orderBy: { title: "asc" },
    });

    let enrolledIds = new Set();
    if (userId) {
      const enrollments = await prisma.enrollment.findMany({
        where: { userId },
        select: { courseId: true },
      });
      enrolledIds = new Set(enrollments.map((e) => e.courseId));
    }

    return NextResponse.json({
      loggedIn: Boolean(userId),
      courses: courses.map((course) => ({
        ...course,
        enrolled: enrolledIds.has(course.id),
      })),
    });
  } catch (err) {
    console.error("Courses GET error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}