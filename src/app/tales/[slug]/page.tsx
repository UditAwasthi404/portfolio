import { notFound } from "next/navigation";
import {
  allProjects,
  getProject,
  getAdjacentProjects,
} from "@/lib/projects";
import TaleScrollDetail from "@/components/tsushima/TaleScrollDetail";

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
  if (!project) return { title: "Tale Scroll" };
  return {
    title: `The Tale of ${project.title} (${project.japaneseTitle})`,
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

  return <TaleScrollDetail project={project} prev={prev} next={next} />;
}
