import { Request, Response } from "express";
import { AuthRequest } from "../../middleware/auth";
import { prisma } from "../../prisma/client";

// 🟢 Add Comment
export const addComment = async (req: AuthRequest, res: Response) => {
  try {
    console.log(req.body, "body");
    const { id } = req.params; // <- FIXED
    const { text } = req.body.data;

    if (!text) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const expense = await prisma.expense.findUnique({
      where: { id }, // <- FIXED
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    const comment = await prisma.expenseComment.create({
      data: {
        text,
        expenseId: id, // <- FIXED
        userId: req.user.id,
      },
      include: {
        user: { select: { id: true, username: true, email: true } },
      },
    });

    res.status(201).json(comment);
  } catch (error) {
    console.error("Error adding comment:", error);
    res.status(500).json({ message: "Error adding comment" });
  }
};

// 🟢 Get Comments for an Expense
export const getCommentsByExpense = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params; // <- FIXED

    const comments = await prisma.expenseComment.findMany({
      where: { expenseId: id }, // <- FIXED
      include: {
        user: { select: { id: true, username: true, email: true } },
      },
      orderBy: { createdAt: "asc" },
    });

    res.status(200).json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    res.status(500).json({ message: "Error fetching comments" });
  }
};
