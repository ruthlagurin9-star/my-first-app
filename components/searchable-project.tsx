"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function SearchableProjects({
  projects,
}: {
  projects: Project[];
}) {
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description} ${project.slug}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="mb-4 w-full rounded-lg border border-gray-300 p-3 text-gray-900"
      />
      <div className="space-y-4">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div
              key={project.slug}
              className="rounded-lg border p-5 shadow-sm"
            >
              <h2 className="text-xl font-bold">{project.name}</h2>
              <p className="text-gray-600">{project.description}</p>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-3 inline-block text-blue-600 hover:underline"
              >
                View Project
              </Link>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No projects found.</p>
        )}
      </div>
    </div>
  );
}