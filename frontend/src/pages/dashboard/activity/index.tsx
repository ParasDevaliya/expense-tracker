import API from "@/api/api";
import ExpenseButton from "@/components/common/addExpenseButton";
import DashboardFooter from "@/components/dashboard-components/footer";
import DashboardHeder from "@/components/dashboard-components/header";
import { getUser } from "@/utils/auth";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function Activity() {
  const user = getUser();
  const [activity, setActivity] = useState([]);
  console.log(activity, "ac");

  useEffect(() => {
    const token = localStorage.getItem("token");

    API.get("/activity/me", { id: user.id }).then((res) =>
      setActivity(res.data)
    );
  }, []);

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <DashboardHeder />
        <div className="flex-grow relative p-4 pb-20 bg-base-300">
          <div className="flex  flex-col justify-between ">
            <div>
              <div className="flex justify-between">
                <h1>Activity</h1>
              </div>

              <div className="mt-5 space-y-4">
                {activity.map((a) => {
                  // 🔵 Build dynamic link
                  let linkTo = "";

                  if (a.type === "GROUP_CREATED" && a.groupId) {
                    linkTo = `/grouppage/${a.groupId}`;
                  } else if (a.type === "EXPENSE_ADDED" && a.expenseId) {
                    linkTo = `/expense/${a.expenseId}`;
                  }

                  return (
                    <Link key={a.id} to={linkTo}>
                      <div className="flex gap-3 items-center shadow-sm rounded-2xl relative px-2 py-3 hover:bg-gray-100 transition">
                        {/* Activity Icon */}
                        <div>
                          <img
                            src="/activity.svg"
                            className="w-18 h-18"
                            alt="activity"
                          />
                        </div>
                        <img
                          src="/profile.svg"
                          className="w-8 h-8 absolute bottom-0 left-10"
                          alt="activity"
                        />

                        {/* Text Section */}
                        <div className="w-full flex flex-col gap-2">
                          <h2 className="text-sm font-semibold">{a.message}</h2>

                          <small className="text-muted text-xs">
                            {new Date(a.createdAt).toLocaleString()}
                          </small>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
            <ExpenseButton />
          </div>
        </div>{" "}
        {/* bottom padding prevents overlap */}
        <DashboardFooter />
      </div>
    </>
  );
}
