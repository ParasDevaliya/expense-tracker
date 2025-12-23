import { Router } from "express";
import {
  createGroup,
  deleteGroup,
  getAllGroups,
  getAllownerGroups,
  getCurrentGroup,
  getGroupMembers,
  joinGroup,
  updateGroup,
} from "./group.controller";
import { verifyAuth } from "../../middleware/auth";

const router = Router();

router.post("/addgroup", verifyAuth, createGroup);
router.get("/", verifyAuth, getAllGroups);
router.get("/ownergroup", verifyAuth, getAllownerGroups);
router.post("/current-group", verifyAuth, getCurrentGroup);
router.get("/:id", verifyAuth, getGroupMembers);
router.delete("/:id", verifyAuth, deleteGroup);
router.post("/join", verifyAuth, joinGroup);
router.put("/update", verifyAuth, updateGroup);

export default router;
