import { PROJECT_CATEGORIES } from "../../../../data/projects";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const project = PROJECT_CATEGORIES
    .flatMap((category) => category.projects)
    .find((item) => item.id === id);

  if (!project) {
    return Response.json({ message: "Project not found" }, { status: 404 });
  }

  return Response.json(project);
}
