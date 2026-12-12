const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const courses = [
  { title: "Full Stack Web Development", instructor: "John Smith", lessons: 48 },
  { title: "Data Science & Machine Learning", instructor: "Sarah Johnson", lessons: 36 },
  { title: "UI/UX Design Masterclass", instructor: "Michael Brown", lessons: 28 },
  { title: "Digital Marketing Fundamentals", instructor: "Emily Davis", lessons: 24 },
  { title: "Python for Beginners", instructor: "Raj Sharma", lessons: 30 },
  { title: "JavaScript Mastery", instructor: "Ananya Verma", lessons: 42 },
  { title: "React & Next.js Complete Guide", instructor: "Rohit Mehta", lessons: 40 },
  { title: "Node.js & Backend Development", instructor: "Karan Singh", lessons: 34 },
  { title: "Database Design with SQL", instructor: "Priya Nair", lessons: 26 },
  { title: "Mobile App Development with Flutter", instructor: "Arjun Patel", lessons: 38 },
  { title: "Cyber Security Essentials", instructor: "Neha Kapoor", lessons: 32 },
  { title: "Cloud Computing with AWS", instructor: "Vikram Rao", lessons: 30 },
  { title: "Graphic Design with Figma", instructor: "Sneha Iyer", lessons: 22 },
  { title: "Excel & Data Analysis", instructor: "Meera Joshi", lessons: 20 },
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