import express, { Request, Response, NextFunction } from "express";
import helmet from "helmet";
import usersRoutes from "./routes/users.routes.js";

const app = express();

app.use(helmet());
app.use(express.json({ limit: "10kb" }));

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Hello World!" });
});

app.use("/users", usersRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Not Found" });
});

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

export default app;
