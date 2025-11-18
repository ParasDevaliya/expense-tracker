import { AuthRequest } from "../../middleware/auth";
import { prisma } from "../../prisma/client";
import { Response } from "express";

export const getMyActivity = async (req: AuthRequest, res: Response) => {
  try {
    const activities = await prisma.activity.findMany({
      where: {
        userId: req.user.id,
      },
      orderBy: { createdAt: "desc" },
      include: {
        group: { select: { id: true, groupname: true } },
        user: { select: { id: true, username: true } },
        expense: { select: { id: true, description: true, total: true } },
      },
    });

    res.json(activities);
  } catch (error) {
    console.error("Error fetching user activity:", error);
    res.status(500).json({ message: "Server error" });
  }
};
