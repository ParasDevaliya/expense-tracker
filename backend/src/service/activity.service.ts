import { prisma } from "../prisma/client";

export async function logActivity({
  userId,
  groupId,
  type,
  message,
  expenseId,
}: {
  userId: string;
  groupId?: string;
  type: string;
  message: string;
  expenseId: string;
}) {
  return prisma.activity.create({
    data: { userId, groupId, type, message, expenseId },
  });
}
