"use client";

export default function Skills() {
  const skills = ["Next.js", "TypeScript", "React", "Tailwind CSS", "Node.js", "Vercel"];

  return (
    <section
      id="skills"
      className="px-6 sm:px-12 py-16 bg-pink-100 rounded-xl shadow-[0_0_3px_#ff69b4] mx-4"
    >
      <h2 className="text-3xl font-bold text-pink-900 mb-6">Skills</h2>
      <ul className="grid sm:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <li
            key={skill}
            className="bg-white p-6 rounded-xl text-center shadow-md hover:bg-pink-700 hover:text-white transition"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
