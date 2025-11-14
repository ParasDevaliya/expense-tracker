import { Router } from "express";

import { verifyAuth } from "../../middleware/auth";
import { addComment, getCommentsByExpense } from "./comment.controller";

const router = Router();

// POST /api/comments/:expenseId
router.post("/:id", verifyAuth, addComment);
router.get("/getcomment/:id", verifyAuth, getCommentsByExpense);

// GET /api/comments/:expenseId

export default router;
