import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        
        <h1 className="text-2xl font-bold">SkillForge</h1>

        <div className="flex gap-5">
          <Link href="/" className="text-xl hover:text-gray-600">Home</Link>
          <Link href="/about" className="text-xl hover:text-gray-600">About</Link>
          <Link href="/services" className="text-xl hover:text-gray-600">Services</Link>
          <Link href="/contact" className="text-xl hover:text-gray-600">Contact</Link>
          <Link href="/my-courses" className="text-xl hover:text-gray-600">My Courses</Link>
          <Link href="/profile" className="text-xl hover:text-gray-600">Profile</Link>
          <Link href="/login" className="text-xl hover:text-gray-600">Login</Link>
          <Link href="/signup" className="text-white text-lg font-medium bg-blue-600 px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-md">Sign Up</Link>
        </div>

      </div>
    </nav>
  );
}