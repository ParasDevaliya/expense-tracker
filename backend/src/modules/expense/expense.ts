import { Router } from "express";
import { addExpense, getGroupExpenses } from "./expense.controller";
import { verifyAuth } from "../../middleware/auth";

const router = Router();

router.post("/addexpense", verifyAuth, addExpense);
router.get("/getexpense", verifyAuth, getGroupExpenses);

export default router;
