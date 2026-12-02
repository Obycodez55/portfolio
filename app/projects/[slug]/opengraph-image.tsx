import { ogImage, ogSize } from "../../og";
import { getProject, projects } from "@/content/projects";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Project case study by Adebayo Obikoya";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return ogImage({
    kicker: `Case study by Adebayo Obikoya · ${project?.tag ?? ""}`,
    title: project?.name ?? "Project",
    line: project?.tagline ?? "",
    photo: false,
  });
}
