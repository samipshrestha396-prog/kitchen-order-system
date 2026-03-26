import express from "express";
import cookieParser from "cookie-parser";
import userRouter from "./routes/userRoute.js";
import menuRouter from "./routes/menuRoute.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", userRouter);
app.use("/api/item", menuRouter);

export default app;
