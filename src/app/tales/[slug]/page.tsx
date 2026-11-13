import { notFound } from "next/navigation";
import {
  allProjects,
  getProject,
  getAdjacentProjects,
} from "@/lib/projects";
import FolioDetail from "@/components/victorian/FolioDetail";

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Folio" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function TaleProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return <FolioDetail project={project} prev={prev} next={next} />;
}
