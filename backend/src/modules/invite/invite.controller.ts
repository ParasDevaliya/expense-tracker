import { Response } from "express";
import crypto from "crypto";
import { AuthRequest } from "../../middleware/auth";
import { prisma } from "../../prisma/client";
import { sendEmail } from "../../utils/sendEmail";

// 🟢 SEND INVITE EMAIL
export const sendInvite = async (req: AuthRequest, res: Response) => {
  try {
    const { groupId, email } = req.body;

    // ✅ Validate input
    if (!groupId || !email) {
      return res
        .status(400)
        .json({ message: "Group ID and email are required" });
    }

    const group = await prisma.group.findUnique({ where: { id: groupId } });
    if (!group) return res.status(404).json({ message: "Group not found" });

    // ✅ Ensure only the owner can send invites
    if (group.ownerId !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Only the group owner can send invites" });
    }

    const token = crypto.randomBytes(32).toString("hex");

    // ✅ Create or update invite
    const invite = await prisma.invite.upsert({
      where: {
        email_groupId: { email, groupId }, // Works if @@unique([email, groupId]) exists in schema
      },
      update: {
        token,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // expires in 24h
        accepted: false,
      },
      create: {
        email,
        groupId,
        token,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });

    // ✅ Generate invite link
    const inviteLink = `${process.env.FRONTEND_URL}/invite/${invite.token}`;

    const html = `
  <h2>You've been invited to join a group!</h2>
  <p><strong>${req.user.username}</strong> invited you to join the group <b>${group.name}</b>.</p>
  <p>Click below to accept the invite:</p>
  <a href="${inviteLink}" target="_blank"
     style="padding:10px 20px;background:#2563eb;color:#fff;text-decoration:none;border-radius:6px;">
     Join Group
  </a>
  <p>This link will expire in 24 hours.</p>
`;

    // ✅ Send invite email
    await sendEmail(email, html, "Group Invite");

    return res.status(200).json({
      message: "Invite sent successfully!",
      inviteId: invite.id,
    });
  } catch (error: any) {
    console.error("Error sending invite:", error);
    return res.status(500).json({
      message: "Failed to send invite",
      error: error.message,
    });
  }
};

// 🟢 ACCEPT INVITE
export const acceptInvite = async (req: AuthRequest, res: Response) => {
  try {
    const { token } = req.params;

    if (!token) {
      return res.status(400).json({ message: "Missing invite token" });
    }

    const invite = await prisma.invite.findUnique({
      where: { token },
    });

    if (!invite) {
      return res.status(404).json({ message: "Invalid or expired invite" });
    }

    // ✅ Check if invite expired
    if (invite.expiresAt < new Date()) {
      return res.status(400).json({ message: "Invite has expired" });
    }

    // ✅ Check if user exists
    const user = await prisma.user.findUnique({
      where: { email: invite.email },
    });

    if (user) {
      // ✅ User already registered → join group
      const existingMembership = await prisma.groupMembers.findFirst({
        where: { userId: user.id, groupId: invite.groupId },
      });

      if (!existingMembership) {
        await prisma.groupMembers.create({
          data: {
            userId: user.id,
            groupId: invite.groupId,
            role: "member",
          },
        });
      }

      // ✅ Mark invite as accepted
      await prisma.invite.update({
        where: { id: invite.id },
        data: { accepted: true },
      });

      return res
        .status(200)
        .json({ message: "You’ve successfully joined the group!" });
    }

    // 🚫 User not registered — frontend should redirect to registration
    return res.status(200).json({
      message: "User not registered",
      needsRegistration: true,
      email: invite.email,
      groupId: invite.groupId,
    });
  } catch (error: any) {
    console.error("Error accepting invite:", error);
    return res.status(500).json({
      message: "Error accepting invite",
      error: error.message,
    });
  }
};
