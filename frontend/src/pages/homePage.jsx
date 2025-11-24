import React from "react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="w-full flex items-center justify-between px-8 py-4 shadow bg-white">
        <h1 className="text-2xl font-bold text-blue-700">MyCompany</h1>
        <div className="flex items-center gap-4">
          <button className="px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition">Login</button>
          <button className="px-5 py-2 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition">Register</button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mt-20 px-4">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">Welcome to Our Company</h1>
        <p className="text-lg text-gray-600 mb-6">
          Join a team that values talent, creativity, and growth. Whether you’re an experienced
          professional or a fresh graduate, we help you build your future with us.
        </p>
        <div className="flex items-center justify-center gap-4 mt-6">
          <button className="px-6 py-3 rounded-2xl shadow bg-blue-600 text-white text-lg hover:bg-blue-700 transition-all">
            Explore Job Openings
          </button>
          <button className="px-6 py-3 rounded-2xl shadow bg-white border text-gray-700 text-lg hover:bg-gray-100 transition-all">
            Learn More
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto w-full px-4">
        <div className="p-6 bg-white rounded-2xl shadow text-center">
          <h3 className="text-xl font-semibold mb-2">Easy Application</h3>
          <p className="text-gray-600">Apply for new roles easily through our smooth and user-friendly process.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow text-center">
          <h3 className="text-xl font-semibold mb-2">Professional Growth</h3>
          <p className="text-gray-600">We support you with mentorship, training, and development programs.</p>
        </div>
        <div className="p-8 bg-white rounded-2xl shadow text-center">
          <h3 className="text-xl font-semibold mb-2">Great Work Environment</h3>
          <p className="text-gray-600">Work in a team that values respect, innovation, and collaboration.</p>
        </div>
      </div>

      {/* Join Section */}
      <div className="mt-20 text-center max-w-3xl mx-auto px-4 mb-20">
        <h2 className="text-3xl font-bold mb-4">Become Part of Our Family</h2>
        <p className="text-gray-600 mb-6">
          We are always searching for talented and passionate individuals. Start your journey with us today.
        </p>
        <button className="px-8 py-3 rounded-2xl shadow bg-green-600 text-white text-lg hover:bg-green-700 transition-all">
          Apply Now
        </button>
      </div>
    </div>
  );
}
