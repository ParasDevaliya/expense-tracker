import API from "@/api/api";
import DashboardFooter from "@/components/dashboard-components/footer";
import DashboardHeder from "@/components/dashboard-components/header";
import { getUser } from "@/utils/auth";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function SelectGroup() {
  const location = useLocation();
  const from = location.state?.from;

  const user = getUser();
  const [groups, setGroups] = useState<any[]>([]);
  const fetchGroups = async () => {
    try {
      const data = await API.get("/group");
      setGroups(data.data);
    } catch (error) {
      console.error("Error fetching groups:", error);
    }
  };

  const fetchOwnerGroups = async () => {
    try {
      const data = await API.get("/group/ownergroup");
      setGroups(data.data);
    } catch (error) {
      console.error("Error fetching groups:", error);
    }
  };

  useEffect(() => {
    if (from === "addexpense") {
      fetchGroups();
    } else {
      fetchOwnerGroups();
    }
  }, [from]);

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <DashboardHeder />
        <div className="flex-grow relative p-4 pb-20 bg-base-300">
          <div className=" ">
            <div>
              {/* ✅ GROUP LOOP */}
              <div className="mt-5 space-y-4">
                {groups.length > 0
                  ? groups.map((group) => (
                      <Link
                        to={
                          from === "addexpense"
                            ? `/addexpense/${group.id}`
                            : `/addfriend/${group.id}`
                        }
                        key={group.id}
                        className="mt-3"
                      >
                        <div className="flex gap-3 items-center bg-base-200 p-3 mt-3 rounded-lg transition">
                          <img
                            src="/bg.svg"
                            className="w-14 h-14"
                            alt="group"
                          />
                          <div>
                            <h2 className="text-white font-semibold">
                              {group.groupname}
                            </h2>
                            <p className="text-gray-400 text-sm">
                              {group.type} • Created by {group.owner?.username}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))
                  : null}
              </div>
            </div>
          </div>
        </div>{" "}
        <DashboardFooter />
      </div>
    </>
  );
}
