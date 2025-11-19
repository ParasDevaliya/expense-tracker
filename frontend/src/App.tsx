import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import LoginPage from "./pages/auth/login";
import HomePage from "./pages/user/home";
import RegisterPage from "./pages/auth/register";
import ForgotPassword from "./pages/auth/forgotpassword";
import ResetPassword from "./pages/auth/resetpassword";
import Dashboard from "./pages/dashboard/home";
import AddExpense from "./pages/dashboard/expense/addexpense";
import AddGroup from "./pages/dashboard/group/addgroup";
import Activity from "./pages/dashboard/activity";
import Profile from "./pages/dashboard/profile";
import GropupPage from "./pages/dashboard/group";
import SelectGroup from "./pages/dashboard/group/select-group";
import Friends from "./pages/dashboard/friends";
import AddFriend from "./pages/dashboard/friends/addfriend";
import InvitePage from "./pages/dashboard/invite";
import ExpensePage from "./pages/dashboard/expense";
import EditGroup from "./pages/dashboard/group/editgroup";
import EditProfile from "./pages/dashboard/profile/editprofile";
import EditExpense from "./pages/dashboard/expense/editexpense";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/addexpense/:id" element={<AddExpense />} />
          <Route path="/editexpense/:expenseId" element={<EditExpense />} />
          <Route path="/addgroup" element={<AddGroup />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/addfriend/:groupId" element={<AddFriend />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/grouppage/:id" element={<GropupPage />} />
          <Route path="/selectgroup" element={<SelectGroup />} />
          <Route path="/invite/:token" element={<InvitePage />} />
          <Route path="/expense/:id" element={<ExpensePage />} />
          <Route path="/editgroup/:id" element={<EditGroup />} />
          <Route path="/edit-profile" element={<EditProfile />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
