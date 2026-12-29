import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNextProject, getProject, projects } from "@/data/projects";
import { ProjectCaseStudy } from "@/components/work/ProjectCaseStudy";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    return { title: "Project not found | Mohamed Khaled" };
  }

  const title = `${project.title} | Mohamed Khaled`;

  return {
    title,
    description: project.summary,
    openGraph: {
      title,
      description: project.summary,
      type: "article",
      images: project.image ? [{ url: project.image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: project.image ? [project.image] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  const next = getNextProject(id);
  const index = projects.findIndex((item) => item.id === id);

  if (!next) {
    notFound();
  }

  return (
    <ProjectCaseStudy
      project={project}
      next={next}
      index={index}
      total={projects.length}
    />
  );
}
