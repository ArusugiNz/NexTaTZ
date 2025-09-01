"use client";

import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-center font-bold text-white text-2xl mb-6">
        My Projects
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="bg-white text-black p-5 rounded-lg shadow-md hover:shadow-xl transition"
          >
            <h2 className="font-bold text-lg mb-2">{project.name}</h2>
            <p className="text-sm text-gray-600 mb-4">{project.desc}</p>

            <div className="flex gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  className="text-sm font-semibold text-green-600 hover:underline"
                >
                  Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
