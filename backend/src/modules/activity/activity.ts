import { Router } from "express";

import { verifyAuth } from "../../middleware/auth";
import { getMyActivity } from "./activity.controller";

const router = Router();

router.get("/me", verifyAuth, getMyActivity);

export default router;
