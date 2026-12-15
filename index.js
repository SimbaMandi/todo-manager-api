  import "dotenv/config";
  import express from "express";
  import cors from "cors";
  import cookieParser from "cookie-parser";
  import { connectDb } from "./src/config/db.js";
  import { requestLogger } from "./src/middleware/requestLogger.js";
  import authRoutes from "./src/routes/authRoutes.js";
  import taskRoutes from "./src/routes/taskRoutes.js";
  import { notFound, errorHandler } from "./src/middleware/errorHandler.js";

  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(requestLogger);
  app.use(cors({ origin: "http://localhost:5173", credentials: true }));
  app.use(express.json());
  app.use(cookieParser());

  app.use("/auth", authRoutes);
  app.use("/tasks", taskRoutes);

  app.get("/", (req, res) => {
    res.json({ message: "Todo Manager API is running" });
  });

  app.use(notFound);
  app.use(errorHandler);

  const startServer = async () => {
    await connectDb();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  };

  startServer();

