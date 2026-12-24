import { EXPERIENCE } from "../../../data/experience";

export async function GET() {
  return Response.json(EXPERIENCE);
}
