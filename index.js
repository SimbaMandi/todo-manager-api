import "dotenv/config";
import express from "express";
import { connectDb } from "./src/config/db.js";
import { requestLogger } from "./src/middleware/requestLogger.js";
import authRoutes from "./src/routes/authRoutes.js";  

const app = express();
const PORT = process.env.PORT || 3000;

app.use(requestLogger);
app.use(express.json());
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Todo Manager API is running" });
});

const startServer = async () => {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();