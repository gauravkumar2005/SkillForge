const features = [
  {
    icon: "📚",
    title: "Wide Range of Courses",
    description:
      "Browse courses in web development, data science, design, marketing and more, and search for the one you need.",
  },
  {
    icon: "▶️",
    title: "Video Lessons",
    description:
      "Watch every lesson as a video right inside the course page, with no need to switch between sites.",
  },
  {
    icon: "📈",
    title: "Progress Tracking",
    description:
      "See how many lessons you have finished and how far along each course is, saved to your account.",
  },
  {
    icon: "🔓",
    title: "Step-by-Step Learning",
    description:
      "Lessons unlock one after another, so you learn in the right order without skipping ahead.",
  },
  {
    icon: "🎓",
    title: "Completion Certificates",
    description:
      "Finish a course and add it to your completed list, ready to show your achievement.",
  },
  {
    icon: "👤",
    title: "Your Own Profile",
    description:
      "Keep your name and bio up to date, and see all your enrolled courses in one place.",
  },
  {
    icon: "🔒",
    title: "Secure Accounts",
    description:
      "Your password is stored in a protected form and your login is kept safe with a secure session.",
  },
  {
    icon: "📱",
    title: "Works on Any Device",
    description:
      "Use SkillForge on your phone, tablet or computer. The pages adjust to fit your screen.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto text-black">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Features</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Everything SkillForge gives you to learn better, track your
            progress and finish what you start.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-200"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-2xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}