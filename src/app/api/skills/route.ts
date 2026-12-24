import { SKILLS } from "../../../data/skills";

export async function GET() {
  return Response.json(SKILLS);
}
