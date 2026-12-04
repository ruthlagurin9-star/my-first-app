import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main className="min-h-[calc(100vh-73px)] bg-[#080a0f] text-slate-100">
      <section className="mx-auto max-w-6xl px-6 py-7 md:py-8">
        <p className="mb-10 text-base text-blue-300">Projects section</p>

        <h1 className="mb-6 text-4xl font-bold tracking-tight">Projects</h1>

        <ul className="space-y-4">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                className="text-xl font-semibold text-slate-100 underline decoration-slate-400 underline-offset-4 transition-colors hover:text-blue-300 hover:decoration-blue-300"
                href={`/projects/${project.slug}`}
              >
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
