import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import { query } from "./config/db.js";

const app = express();

app.use(morgan("dev"));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/health", async (_req, res) => {
  await query("SELECT 1");
  res.json({ status: "ok" });
});

app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    console.error(err);
    res
      .status(500)
      .json({ error: { code: "INTERNAL", message: "Something went wrong" } });
  },
);

export default app;
