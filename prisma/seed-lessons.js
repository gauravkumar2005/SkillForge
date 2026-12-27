const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const lessonData = {
  "Full Stack Web Development": [
    { title: "Introduction", videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_1" },
    { title: "HTML Basics", videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_2" },
    { title: "CSS Basics", videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID_3" },
  ],
  "Python for Beginners": [
    { title: "Getting Started", videoUrl: "https://youtu.be/VIDEO_ID_4" },
    { title: "Variables", videoUrl: "https://youtu.be/VIDEO_ID_5" },
  ],
};

async function main() {
  for (const [courseTitle, lessons] of Object.entries(lessonData)) {
    const course = await prisma.course.findUnique({ where: { title: courseTitle } });
    if (!course) {
      console.log("Course not found:", courseTitle);
      continue;
    }

    if (lessons.length > course.lessons) {
      console.log(
        `Warning: "${courseTitle}" has ${course.lessons} lessons but you listed ${lessons.length}. Extra ones will not show.`
      );
    }

    for (let i = 0; i < lessons.length; i++) {
      const { title, videoUrl } = lessons[i];
      await prisma.lesson.upsert({
        where: { courseId_position: { courseId: course.id, position: i + 1 } },
        update: { title, videoUrl },
        create: { courseId: course.id, position: i + 1, title, videoUrl },
      });
    }
    console.log(`Saved ${lessons.length} lessons for "${courseTitle}".`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());