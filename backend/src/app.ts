import express from "express";
import cors from "cors";
import path from "path";
import authRouter from "./modules/auth/auth";
import groupRouter from "./modules/group/group";
import expenseRouter from "./modules/expense/expense";
import inviteRouter from "./modules/invite/invite";
import commentRouter from "./modules/comment/comment";
import activityRoutes from "./modules/activity/activity";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/group", groupRouter);
app.use("/api/expense", expenseRouter);
app.use("/api/invite", inviteRouter);
app.use("/api/comment", commentRouter);
app.use("/api/activity", activityRoutes);
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get("/", (req, res) => {
  res.send("API working!");
});

export default app;
