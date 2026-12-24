import { PROJECT_CATEGORIES } from "../../../data/projects";

export async function GET() {
  return Response.json(PROJECT_CATEGORIES);
}
