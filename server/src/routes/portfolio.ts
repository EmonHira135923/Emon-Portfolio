import { Router, type Request, type Response } from "express";
import { PROJECT_CATEGORIES } from "../data/projects";
import { SKILLS } from "../data/skills";
import { EXPERIENCE } from "../data/experience";
import { EDUCATION } from "../data/education";

export const portfolioRouter = Router();

portfolioRouter.get("/projects", (_request: Request, response: Response) => {
  response.json(PROJECT_CATEGORIES);
});

portfolioRouter.get("/projects/:id", (request: Request, response: Response) => {
  const project = PROJECT_CATEGORIES
    .flatMap((category) => category.projects)
    .find((item) => item.id === request.params.id);

  if (!project) {
    response.status(404).json({ message: "Project not found" });
    return;
  }

  response.json(project);
});

portfolioRouter.get("/skills", (_request: Request, response: Response) => {
  response.json(SKILLS);
});

portfolioRouter.get("/experience", (_request: Request, response: Response) => {
  response.json(EXPERIENCE);
});

portfolioRouter.get("/education", (_request: Request, response: Response) => {
  response.json(EDUCATION);
});
