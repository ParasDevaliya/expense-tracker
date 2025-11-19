import { AuthRequest } from "../../middleware/auth";
import { Response } from "express";
import { prisma } from "../../prisma/client";
import { logActivity } from "../../service/activity.service";
import { extractImage } from "../../utils/openAi";

export const addExpense = async (req: AuthRequest, res: Response) => {
  try {
    const { description, total, date, note } = req.body;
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

    const fileUrl = req.file ? `./uploads/${req.file.filename}` : null;

    const expense = await prisma.expense.create({
      data: {
        description,
        total: parseFloat(total),
        groupId,
        userId,
        date,
        note: note === "" ? null : note,
        fileUrl,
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
    console.log(fileUrl, "here 5");
    if (fileUrl !== null) {
      const subExpense = await extractImage(fileUrl);
      if (subExpense) {
        const items = subExpense.parsed.items;

        await prisma.subExpense.create({
          data: {
            expenseId: expense.id,
            userId,
            total: subExpense.parsed.total,
            items: items, // 👈 store WHOLE array inside JSON field
          },
        });
      }
      console.log(subExpense, "sub expense");
    }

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
        subExpense: {
          select: {
            id: true,
            items: true,
            total: true,
            expenseId: true,
            userId: true,
          },
        },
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
        subExpense: {
          select: {
            id: true,
            items: true,
            total: true,
            expenseId: true,
            userId: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(expenses);
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({ message: "Server error fetching expenses" });
  }
};

export const editExpense = async (req: AuthRequest, res: Response) => {
  try {
    const { description, total, date, note } = req.body;
    const expenseId = req.params.expenseId;

    const old = await prisma.expense.findUnique({
      where: { id: expenseId },
    });

    if (!old) return res.status(404).json({ message: "Expense not found" });

    const fileUrl = req.file ? `./uploads/${req.file.filename}` : old.fileUrl;

    const expense = await prisma.expense.update({
      where: { id: expenseId },
      data: {
        description,
        total: parseFloat(total),
        date,
        note: note === "" ? null : note,
        fileUrl,
      },
    });

    res.status(200).json({ message: "Expense updated", expense });
  } catch (err) {
    console.log("Edit error", err);
    res.status(500).json({ message: "Server error updating expense" });
  }
};

export const getExpenseById = async (req, res) => {
  const exp = await prisma.expense.findUnique({
    where: { id: req.params.expenseId },
    include: { group: true },
  });

  res.json({ expense: exp });
};
