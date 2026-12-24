import cors from "cors";
import "dotenv/config";
import express from "express";
import { portfolioRouter } from "./routes/portfolio";

const app = express();
const port = Number(process.env.PORT ?? 5000);
const allowedOrigin = process.env.CLIENT_URL ?? "http://localhost:3000";

app.use(cors({ origin: allowedOrigin }));
app.use(express.json());
app.use("/api", portfolioRouter);

app.use((_request, response) => {
  response.status(404).json({ message: "API route not found" });
});

app.listen(port, () => {
  console.log(`Portfolio API running on http://localhost:${port}`);
});
