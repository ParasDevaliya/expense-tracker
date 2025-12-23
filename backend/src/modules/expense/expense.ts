import { Router } from "express";
import {
  addExpense,
  editExpense,
  getExpenseById,
  getExpenseDetails,
  getGroupExpenses,
} from "./expense.controller";
import { verifyAuth } from "../../middleware/auth";
import { upload } from "../../middleware/upload";

const router = Router();

router.post("/addexpense", verifyAuth, upload.single("file"), addExpense);
router.get("/getexpense", verifyAuth, getGroupExpenses);
router.get("/getexpensedetails", verifyAuth, getExpenseDetails);
router.get("/:expenseId", verifyAuth, getExpenseById);
router.put("/edit/:expenseId", verifyAuth, upload.single("file"), editExpense);

export default router;
