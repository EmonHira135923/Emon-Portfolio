import { EDUCATION } from "../../../data/education";

export async function GET() {
  return Response.json(EDUCATION);
}
