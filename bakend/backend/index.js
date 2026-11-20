import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import seedVacancies from "./utils/seedVacancies.js";
import authRoutes from "./routes/authRoutes.js";
import vacancyRoutes from "./routes/vacancyRoutes.js";
import { notFound, errorHandler } from "./middlewares/errorMiddleware.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Ensure DB & initial vacancies are initialized before handling API routes
let isInitialized = false;
app.use(async (req, res, next) => {
  try {
    if (!isInitialized) {
      await connectDB();
      await seedVacancies();
      isInitialized = true;
    }
    next();
  } catch (error) {
    next(error);
  }
});

app.get("/", (req, res) => {
  res.send("API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/vacancies", vacancyRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start local listener only when not running on Vercel serverless
if (!process.env.VERCEL) {
  (async () => {
    try {
      await connectDB();
      await seedVacancies();
      isInitialized = true;
      app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
      });
    } catch (error) {
      console.error(error.message);
    }
  })();
}

export default app;