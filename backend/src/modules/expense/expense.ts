import { Router } from "express";
import {
  addExpense,
  getExpenseDetails,
  getGroupExpenses,
} from "./expense.controller";
import { verifyAuth } from "../../middleware/auth";

const router = Router();

router.post("/addexpense", verifyAuth, addExpense);
router.get("/getexpense", verifyAuth, getGroupExpenses);
router.get("/getexpensedetails", verifyAuth, getExpenseDetails);

export default router;
