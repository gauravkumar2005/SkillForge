import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getSessionUserId } from "../../../lib/session";

function toItem(enrollment) {
  const { course, completedLessons } = enrollment;
  return {
    courseId: course.id,
    title: course.title,
    instructor: course.instructor,
    lessons: course.lessons,
    completedLessons,
    progress: Math.round((completedLessons / course.lessons) * 100),
  };
}

export async function GET() {
  try {
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json({ error: "Not logged in." }, { status: 401 });
    }

    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      include: { course: true },
      orderBy: { createdAt: "desc" },
    });

    const enrolledIds = enrollments.map((e) => e.courseId);
    const available = await prisma.course.findMany({
      where: { id: { notIn: enrolledIds } },
      orderBy: { title: "asc" },
    });

    return NextResponse.json({
      enrolled: enrollments.map(toItem),
      available,
    });
  } catch (err) {
    console.error("My courses GET error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}

// Enroll in a course
export async function POST(req) {
  try {
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json({ error: "Not logged in." }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const courseId = String(body?.courseId ?? "");

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (existing) {
      return NextResponse.json(
        { error: "You are already enrolled in this course." },
        { status: 409 }
      );
    }

    await prisma.enrollment.create({ data: { userId, courseId } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("My courses POST error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}

// Mark the next lesson as complete
export async function PATCH(req) {
  try {
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json({ error: "Not logged in." }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const courseId = String(body?.courseId ?? "");

    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      include: { course: true },
    });
    if (!enrollment) {
      return NextResponse.json(
        { error: "You are not enrolled in this course." },
        { status: 404 }
      );
    }
    if (enrollment.completedLessons >= enrollment.course.lessons) {
      return NextResponse.json(
        { error: "This course is already completed." },
        { status: 400 }
      );
    }

    const updated = await prisma.enrollment.update({
      where: { id: enrollment.id },
      data: { completedLessons: { increment: 1 } },
      include: { course: true },
    });

    return NextResponse.json({ item: toItem(updated) });
  } catch (err) {
    console.error("My courses PATCH error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}