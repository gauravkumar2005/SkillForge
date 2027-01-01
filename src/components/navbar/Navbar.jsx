import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        
        <div>
          <h1 className="text-2xl font-bold">SkillForge</h1>
        </div>

        <div className="flex gap-4">
          <a href="/" className="text-xl hover:text-gray-600">Home</a>
          <a href="#about" className="text-xl hover:text-gray-600">About</a>
          <a href="#services" className="text-xl hover:text-gray-600">Services</a>
          <Link href="/all-courses" className="text-xl underline decoration-blue-600 hover:text-blue-600">All Courses</Link>
          <a href="#features" className="text-xl hover:text-gray-600">Features</a>
          <a href="#contact" className="text-xl hover:text-gray-600">Contact</a>
          <Link href="/profile" className="text-xl hover:text-gray-600">Profile</Link>
        </div>

        <div className="flex gap-3">
          <Link href="/login" className="text-white text-lg font-medium bg-blue-600 px-2 py-1 rounded-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-md">Login</Link>
          <Link href="/signup" className="text-white text-lg font-medium bg-blue-600 px-2 py-1 rounded-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-md">Sign Up</Link>
        </div>

      </div>
    </nav>
  );
}