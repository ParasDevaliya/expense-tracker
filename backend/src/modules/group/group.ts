import { Router } from "express";
import {
  createGroup,
  deleteGroup,
  getAllGroups,
  getCurrentGroup,
  getGroupMembers,
  joinGroup,
} from "./group.controller";
import { verifyAuth } from "../../middleware/auth";

const router = Router();

router.post("/addgroup", verifyAuth, createGroup);
router.get("/", verifyAuth, getAllGroups);
router.post("/current-group", verifyAuth, getCurrentGroup);
router.get("/:id", verifyAuth, getGroupMembers);
router.delete("/:id", verifyAuth, deleteGroup);
router.post("/join", verifyAuth, joinGroup);

export default router;
