import React from 'react';
export default function Projects() {
  const projects = [
    { title: "Portfolio Website", desc: "Responsive portfolio built with React & Tailwind." },
    { title: "To-Do App", desc: "Task manager app with filtering & priority features." },
    { title: "Calculator", desc: "Modern calculator with theme toggle support." },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900 text-white text-center">
      <h2 className="text-3xl font-bold">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-8 px-6">
        {projects.map((p, i) => (
          <div key={i} className="bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-gray-300">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
