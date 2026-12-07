import Link from "next/link";
import FavoriteButton from "./favorite-button";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";


type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectDetails({ params }: Props) {
  // Next.js 16 requires awaiting params.
  const { slug } = await params;

  // Trigger the error screen for demonstration.
  if (slug === "broken") {
    throw new Error("Something went wrong while loading this project.");
  }

  const project = projects.find((item) => item.slug === slug);

  // Show the not-found screen if the project does not exist.
  if (!project) {
    notFound();
  }

  // Two-second demo delay to show the loading screen.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <main>
      <h1>{project.name}</h1>

      <p>{project.description}</p>


<FavoriteButton />

      <Link href="/projects">← Back to Projects</Link>
    </main>
  );
}
