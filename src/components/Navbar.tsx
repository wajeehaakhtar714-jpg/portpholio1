"use client";

export default function Navbar() {
  const sections = ["about", "skills", "projects", "contact"];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-pink-400 text-white-800 flex justify-between items-center px-6 py-3 shadow-md z-50">
      {/* Left Side - Icon */}
      <div className="flex items-center space-x-2">
        <img
          src="img.jpg"
          alt="img.jpg"
          className="w-10 h-10 rounded-full bg-white p-1"
        />
        <span className="font-bold text-lg">MyPortfolio</span>
      </div>

      {/* Right Side - Links */}
      <div className="flex space-x-6 text-sm sm:text-base">
        {sections.map((s) => (
          <button
            key={s}
            onClick={() => scrollTo(s)}
            className="hover:underline underline-offset-4 transition"
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
    </nav>
  );
}
