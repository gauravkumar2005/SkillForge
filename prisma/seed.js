const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const courses = [
  { title: "Full Stack Web Development", instructor: "John Smith", lessons: 48 },
  { title: "Data Science & Machine Learning", instructor: "Sarah Johnson", lessons: 36 },
  { title: "UI/UX Design Masterclass", instructor: "Michael Brown", lessons: 28 },
  { title: "Digital Marketing Fundamentals", instructor: "Emily Davis", lessons: 24 },
];

async function main() {
  for (const course of courses) {
    await prisma.course.upsert({
      where: { title: course.title },
      update: {},
      create: course,
    });
  }
  console.log("Seeded", courses.length, "courses.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());