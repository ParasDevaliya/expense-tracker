import { Router } from "express";
import { verifyAuth } from "../../middleware/auth";
import { acceptInvite, sendInvite } from "./invite.controller";

const router = Router();

router.post("/send", verifyAuth, sendInvite);
router.get("/accept/:token", acceptInvite); // public route

export default router;