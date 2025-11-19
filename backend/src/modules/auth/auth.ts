import { Router } from "express";
import {
  forgotPassword,
  getMe,
  loginUser,
  registerUser,
  resetPassword,
  updateProfile,
} from "./auth.controller";
import { verifyAuth } from "../../middleware/auth";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.get("/me", verifyAuth, getMe);
router.put("/update-profile", verifyAuth, updateProfile);

export default router;
