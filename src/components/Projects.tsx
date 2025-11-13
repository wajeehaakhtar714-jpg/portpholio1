"use client";

export default function Projects() {
  const projects = [
    { title: "Portfolio Website" },
    { title: "E-Commerce App" },
    { title: "Blog Platform" },
  ];

  return (
    <section
      id="projects"
      className="px-6 sm:px-12 py-16 bg-pink-100 rounded-xl shadow-[0_0_3px_#ff69b4] mx-4"
    >
      <h2 className="text-3xl font-bold text-pink-900 mb-6">Projects</h2>
      <div className="grid sm:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div
            key={p.title}
            className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition flex flex-col items-center justify-center"
          >
            <div className="w-40 h-40 bg-pink-200 rounded-xl flex items-center justify-center mb-4 font-bold text-pink-900">
              {p.title}
            </div>
            <h3 className="text-xl font-semibold text-pink-700">{p.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
