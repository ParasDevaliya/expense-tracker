import { Response } from "express";
import { AuthRequest } from "../../middleware/auth";
import { prisma } from "../../prisma/client";
import { logActivity } from "../../service/activity.service";

export const createGroup = async (req: AuthRequest, res: Response) => {
  try {
    const { groupname, type } = req.body.data;

    if (!groupname || !type) {
      return res.status(400).json({ message: "Name and type are required" });
    }

    // ✅ Create group with ownerId = logged-in user's id
    const group = await prisma.group.create({
      data: {
        groupname,
        type,
        ownerId: req.body.userId,
      },
      include: { owner: true }, // optional: include owner info
    });

    if (group) {
      await prisma.groupMembers.create({
        data: { groupId: group.id, userId: req.body.userId, role: "owner" },
      });
    }

    await logActivity({
      userId: req.user.id,
      groupId: group.id,
      type: "GROUP_CREATED",
      message: `${req.user.username} created the group "${group.groupname}"`,
    });

    res.status(201).json({ message: "Group created successfully", group });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllGroups = async (req: AuthRequest, res: Response) => {
  try {
    const userId = String(req.user.id); // IMPORTANT FIX

    const groups = await prisma.group.findMany({
      where: {
        OR: [
          { ownerId: userId }, // groups created by user

          {
            groupMembers: {
              some: { userId }, // groups user joined
            },
          },
        ],
      },

      include: {
        owner: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },

        groupMembers: {
          include: {
            user: {
              select: {
                id: true,
                username: true,
                email: true,
              },
            },
          },
        },
      },
    });

    res.json(groups);
  } catch (error) {
    console.error("Error fetching groups:", error);
    res.status(500).json({ message: "Error fetching groups" });
  }
};

export const joinGroup = async (req: AuthRequest, res: Response) => {
  try {
    const { groupId } = req.body;
    const userId = req.user.id;

    const existing = await prisma.membership.findFirst({
      where: { groupId, userId },
    });

    if (existing) {
      return res.status(400).json({ message: "Already a member" });
    }

    const membership = await prisma.membership.create({
      data: { groupId, userId },
    });

    res.status(201).json({ message: "Joined group", membership });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error joining group" });
  }
};

export const leaveGroup = async (req: AuthRequest, res: Response) => {
  try {
    const { groupId } = req.body;
    const userId = req.user.id;

    await prisma.groupMembers.deleteMany({
      where: { groupId, userId },
    });

    res.status(200).json({ message: "Left group" });
  } catch (error) {
    res.status(500).json({ message: "Error leaving group" });
  }
};

export const getGroupMembers = async (req: AuthRequest, res: Response) => {
  try {
    const { groupId } = req.params;

    const members = await prisma.groupMembers.findMany({
      where: { groupId },
      include: {
        user: {
          select: { id: true, username: true, email: true },
        },
      },
    });

    res.status(200).json(
      members.map((m) => ({
        id: m.user.id,
        username: m.user.username,
        email: m.user.email,
        role: m.role,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: "Error fetching members" });
  }
};

export const deleteGroup = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // 1️⃣ Find the group
    const group = await prisma.group.findUnique({ where: { id } });

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    // 2️⃣ Check ownership
    if (group.ownerId !== req.user.id) {
      return res.status(403).json({ message: "You are not the group owner" });
    }

    // 3️⃣ Remove related memberships first (to keep DB clean)
    await prisma.groupMembers.deleteMany({
      where: { groupId: id },
    });

    // 4️⃣ Now delete the group itself
    await prisma.group.delete({ where: { id } });

    res.status(200).json({ message: "Group deleted successfully" });
  } catch (error) {
    console.error("Delete group error:", error);
    res.status(500).json({ message: "Server error while deleting group" });
  }
};

export const getCurrentGroup = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.body; // groupId from route

    const group = await prisma.group.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
        groupMembers: {
          include: {
            user: {
              select: { id: true, username: true, email: true },
            },
          },
        },
      },
    });

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    // Optionally hide membership IDs and return clean structure
    const members = group.groupMembers.map((m) => m.user);

    res.status(200).json({
      id: group.id,
      name: group.groupname,
      type: group.type,
      createdAt: group.createdAt,
      owner: group.owner,
      members,
    });
  } catch (error) {
    console.error("Error fetching group:", error);
    res.status(500).json({ message: "Server error fetching group" });
  }
};

export const getAllownerGroups = async (req: AuthRequest, res: Response) => {
  try {
    const groups = await prisma.group.findMany({
      where: { ownerId: req.user.id },
      include: {
        owner: {
          select: { id: true, username: true, email: true },
        },
      },
    });

    res.status(200).json(groups);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateGroup = async (req: AuthRequest, res: Response) => {
  try {
    const { id, name, type } = req.body;

    // basic validation
    if (!id) {
      return res.status(400).json({ message: "Group ID is required" });
    }
    if (!name && !type) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    // Check group exists
    const existing = await prisma.group.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ message: "Group not found" });
    }

    // Update the group
    const updatedGroup = await prisma.group.update({
      where: { id },
      data: {
        groupname: name || existing.groupname,
        type: type || existing.type,
      },
    });

    return res.status(200).json({
      message: "Group updated successfully",
      group: updatedGroup,
    });
  } catch (error) {
    console.error("Update Group Error:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};
