import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { getSessionUserId } from "../../../../lib/session";

export async function GET(req, { params }) {
  try {
    const { courseId } = await params;

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    const userId = await getSessionUserId();
    let enrollment = null;
    if (userId) {
      enrollment = await prisma.enrollment.findUnique({
        where: { userId_courseId: { userId, courseId } },
      });
    }

    return NextResponse.json({
      loggedIn: Boolean(userId),
      course,
      enrolled: Boolean(enrollment),
      completedLessons: enrollment?.completedLessons ?? 0,
    });
  } catch (err) {
    console.error("Course GET error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}