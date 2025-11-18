import { AuthRequest } from "../../middleware/auth";
import { Response } from "express";
import { prisma } from "../../prisma/client";
import { logActivity } from "../../service/activity.service";

export const addExpense = async (req: AuthRequest, res: Response) => {
  try {
    const { description, total, date, note } = req.body.data;
    const userId = req.body.userId;
    const groupId = req.body.groupId;

    if (!description || !total || !groupId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // ✅ Optional: Check if user is part of this group (security)
    const membership = await prisma.groupMembers.findFirst({
      where: { groupId, userId },
    });

    if (!membership) {
      return res
        .status(403)
        .json({ message: "You are not a member of this group" });
    }

    const expense = await prisma.expense.create({
      data: {
        description,
        total: parseFloat(total),
        groupId,
        userId,
        date,
        note: note === "" ? null : note,
      },
      include: {
        user: { select: { id: true, username: true, email: true } },
        group: { select: { id: true, groupname: true } },
      },
    });

    await logActivity({
      userId: userId,
      groupId: groupId,
      expenseId: expense.id,
      type: "EXPENSE_ADDED",
      message: `${expense.user.username} added expense in "${expense.group.groupname}" group`,
    });

    res.status(201).json({ message: "Expense added successfully", expense });
  } catch (error) {
    console.error("Error adding expense:", error);
    res.status(500).json({ message: "Server error adding expense" });
  }
};

export const getGroupExpenses = async (req: AuthRequest, res: Response) => {
  try {
    const { groupId } = req.query;

    // Check if the group exists first
    const expenseCheck = await prisma.expense.findFirst({
      where: {
        groupId,
      },
    });

    // If the group does not exist, return a 404 or 400 error
    if (!expenseCheck) {
      return res.status(404).json({ message: "Expense not found" });
    }

    const expenses = await prisma.expense.findMany({
      where: { groupId },
      include: {
        user: { select: { id: true, username: true } },
        group: { select: { id: true, groupname: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(expenses);
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({ message: "Server error fetching expenses" });
  }
};

export const getExpenseDetails = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.query;

    const expenses = await prisma.expense.findMany({
      where: { id },
      include: {
        user: { select: { id: true, username: true } },
        group: { select: { id: true, groupname: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(expenses);
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({ message: "Server error fetching expenses" });
  }
};
