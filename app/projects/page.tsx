import { projects } from "@/lib/projects";
import SearchableProjects from "@/components/searchable-project";

export const metadata = {
  title: "Projects | My Personal Website",
  description: "A list of projects I've worked on.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-4 text-4xl font-bold"> My Projects</h1>
      <p className="mb-8 text-base text-blue-600">
        Search and explore my projects.
      </p>
      <SearchableProjects projects={projects} />
    </main>
  );
}
