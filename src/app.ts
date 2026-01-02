import express, { Request, Response } from "express";
import cors from "cors";

const app = express();

// global middlewares
app.use(cors());
app.use(express.json());

// health check
app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

//Routes
app.get("/", (req, res) => {
    res.json({
      name: "SaaS Service Platform API",
      status: "running",
      env: process.env.NODE_ENV,
    });
  });
  

export default app;
