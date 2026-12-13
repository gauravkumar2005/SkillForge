// import Link from "next/link";

// const services = [
//   {
//     icon: "🎓",
//     title: "Online Courses",
//     description:
//       "Learn at your own pace with structured courses in web development, data science, design and marketing.",
//   },
//   {
//     icon: "👨‍🏫",
//     title: "Live Mentorship",
//     description:
//       "Get your doubts solved by experienced instructors through live sessions and one-on-one guidance.",
//   },
//   {
//     icon: "🛠️",
//     title: "Project-Based Learning",
//     description:
//       "Build real projects for your portfolio instead of only watching videos and reading theory.",
//   },
//   {
//     icon: "📜",
//     title: "Certifications",
//     description:
//       "Earn a certificate after finishing a course to show your skills to employers and clients.",
//   },
//   {
//     icon: "💼",
//     title: "Career Support",
//     description:
//       "Resume reviews, interview preparation and guidance to help you take your first step into the industry.",
//   },
//   {
//     icon: "🏢",
//     title: "Corporate Training",
//     description:
//       "Custom training programs for teams and companies who want to upskill their people.",
//   },
// ];

// const steps = [
//   {
//     title: "Create your account",
//     description: "Sign up for free in less than a minute.",
//   },
//   {
//     title: "Choose a course",
//     description: "Pick the skill you want to learn and enroll.",
//   },
//   {
//     title: "Learn and practice",
//     description: "Finish lessons one by one and track your progress.",
//   },
//   {
//     title: "Get certified",
//     description: "Complete the course and earn your certificate.",
//   },
// ];

// export default function ServicesPage() {
//   return (
//     <main className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <section className="bg-blue-600 text-white py-16 px-6">
//         <div className="max-w-7xl mx-auto">
//           <h1 className="text-4xl font-bold">Our Services</h1>
//           <p className="mt-3 text-blue-100 max-w-2xl">
//             Everything you need to learn a new skill, build real projects and
//             move ahead in your career.
//           </p>
//         </div>
//       </section>

//       {/* Services Grid */}
//       <section className="max-w-7xl mx-auto text-black px-6 py-16">
//         <h2 className="text-3xl font-bold mb-2">What We Offer</h2>
//         <p className="text-gray-600 mb-10">
//           Choose the service that fits your learning goals.
//         </p>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {services.map((service) => (
//             <div
//               key={service.title}
//               className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-200"
//             >
//               <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-2xl mb-5">
//                 {service.icon}
//               </div>

//               <h3 className="text-xl font-semibold mb-2">{service.title}</h3>

//               <p className="text-gray-600 leading-relaxed">
//                 {service.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* How it works */}
//       <section className="bg-white py-16 px-6">
//         <div className="max-w-7xl mx-auto text-black">
//           <h2 className="text-3xl font-bold mb-2">How It Works</h2>
//           <p className="text-gray-600 mb-10">Four simple steps to get started.</p>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {steps.map((step, index) => (
//               <div key={step.title}>
//                 <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mb-4">
//                   {index + 1}
//                 </div>
//                 <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
//                 <p className="text-gray-600">{step.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Call to action */}
//       <section className="px-6 py-16">
//         <div className="max-w-4xl mx-auto bg-blue-600 text-white rounded-2xl p-10 text-center">
//           <h2 className="text-3xl font-bold">Ready to start learning?</h2>
//           <p className="mt-3 text-blue-100">
//             Create a free account and enroll in your first course today.
//           </p>

//           <div className="mt-8 flex flex-wrap justify-center gap-4">
//             <Link
//               href="/signup"
//               className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
//             >
//               Get Started
//             </Link>
//             <Link
//               href="/contact"
//               className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
//             >
//               Contact Us
//             </Link>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }