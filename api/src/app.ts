import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import { query } from "./config/db.js";
import { AppError } from "./errors.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(morgan("dev"));
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", async (_req, res) => {
  await query("SELECT 1");
  res.json({ status: "ok" });
});
app.use("/auth", authRoutes);

app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    if (err instanceof AppError) {
      return res
        .status(err.status)
        .json({ error: { code: err.code, message: err.message } });
    }

    console.error(err);
    res
      .status(500)
      .json({ error: { code: "INTERNAL", message: "Something went wrong" } });
  },
);

export default app;
