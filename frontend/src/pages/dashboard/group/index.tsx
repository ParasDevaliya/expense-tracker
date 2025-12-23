import { Link, useParams } from "react-router-dom";
import DashboardFooter from "@/components/dashboard-components/footer";
import API from "@/api/api";
import { useEffect, useState } from "react";
import dayjs from "dayjs";

export default function GropupPage() {
  const { id } = useParams();
  const [currentGroup, setCurrentGroup] = useState<any[]>([]);
  const [groupExpense, setGroupExpense] = useState<any[]>([]);

  const fetchGroups = async () => {
    try {
      const data = await API.post("/group/current-group", { id });
      setCurrentGroup(data.data);
      console.log(data.data, "data");
    } catch (error) {
      console.error("Error fetching groups:", error);
    }
  };

  const fetchGroupExpense = async () => {
    try {
      const data = await API.get("/expense/getexpense", {
        params: { groupId: id },
      });
      console.log(data, "data");
      setGroupExpense(data.data);
    } catch (error) {
      console.error("Error fetching groups expense :", error);
    }
  };

  useEffect(() => {
    fetchGroups();
    fetchGroupExpense();
  }, []);

  return (
    <>
      <div className="min-h-screen bg-base-300">
        <div className="bg-base-200 p-4">
          <div className="flex justify-between items-end">
            <div className=" ">
              <div className="flex gap-3">
                <Link to="/dashboard">
                  {" "}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    width="25px"
                    height="25px"
                  >
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g
                      id="SVGRepo_tracerCarrier"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></g>
                    <g id="SVGRepo_iconCarrier">
                      {" "}
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M11.7071 4.29289C12.0976 4.68342 12.0976 5.31658 11.7071 5.70711L6.41421 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H6.41421L11.7071 18.2929C12.0976 18.6834 12.0976 19.3166 11.7071 19.7071C11.3166 20.0976 10.6834 20.0976 10.2929 19.7071L3.29289 12.7071C3.10536 12.5196 3 12.2652 3 12C3 11.7348 3.10536 11.4804 3.29289 11.2929L10.2929 4.29289C10.6834 3.90237 11.3166 3.90237 11.7071 4.29289Z"
                        fill="#ffffff"
                      ></path>{" "}
                    </g>
                  </svg>
                </Link>
              </div>
            </div>
            <Link to={`/editgroup/${currentGroup?.id}`}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                width="30px"
                height="30px"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M11.0175 19C10.6601 19 10.3552 18.7347 10.297 18.373C10.2434 18.0804 10.038 17.8413 9.76171 17.75C9.53658 17.6707 9.31645 17.5772 9.10261 17.47C8.84815 17.3365 8.54289 17.3565 8.30701 17.522C8.02156 17.7325 7.62943 17.6999 7.38076 17.445L6.41356 16.453C6.15326 16.186 6.11944 15.7651 6.33361 15.458C6.49878 15.2105 6.52257 14.8914 6.39601 14.621C6.31262 14.4332 6.23906 14.2409 6.17566 14.045C6.08485 13.7363 5.8342 13.5051 5.52533 13.445C5.15287 13.384 4.8779 13.0559 4.87501 12.669V11.428C4.87303 10.9821 5.18705 10.6007 5.61601 10.528C5.94143 10.4645 6.21316 10.2359 6.33751 9.921C6.37456 9.83233 6.41356 9.74433 6.45451 9.657C6.61989 9.33044 6.59705 8.93711 6.39503 8.633C6.1424 8.27288 6.18119 7.77809 6.48668 7.464L7.19746 6.735C7.54802 6.37532 8.1009 6.32877 8.50396 6.625L8.52638 6.641C8.82735 6.84876 9.21033 6.88639 9.54428 6.741C9.90155 6.60911 10.1649 6.29424 10.2375 5.912L10.2473 5.878C10.3275 5.37197 10.7536 5.00021 11.2535 5H12.1115C12.6248 4.99976 13.0629 5.38057 13.1469 5.9L13.1625 5.97C13.2314 6.33617 13.4811 6.63922 13.8216 6.77C14.1498 6.91447 14.5272 6.87674 14.822 6.67L14.8707 6.634C15.2842 6.32834 15.8528 6.37535 16.2133 6.745L16.8675 7.417C17.1954 7.75516 17.2366 8.28693 16.965 8.674C16.7522 8.99752 16.7251 9.41325 16.8938 9.763L16.9358 9.863C17.0724 10.2045 17.3681 10.452 17.7216 10.521C18.1837 10.5983 18.5235 11.0069 18.525 11.487V12.6C18.5249 13.0234 18.2263 13.3846 17.8191 13.454C17.4842 13.5199 17.2114 13.7686 17.1083 14.102C17.0628 14.2353 17.0121 14.3687 16.9562 14.502C16.8261 14.795 16.855 15.1364 17.0323 15.402C17.2662 15.7358 17.2299 16.1943 16.9465 16.485L16.0388 17.417C15.7792 17.6832 15.3698 17.7175 15.0716 17.498C14.8226 17.3235 14.5001 17.3043 14.2331 17.448C14.0428 17.5447 13.8475 17.6305 13.6481 17.705C13.3692 17.8037 13.1636 18.0485 13.1099 18.346C13.053 18.7203 12.7401 18.9972 12.3708 19H11.0175Z"
                    stroke="#ffffff"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>{" "}
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M13.9747 12C13.9747 13.2885 12.9563 14.333 11.7 14.333C10.4437 14.333 9.42533 13.2885 9.42533 12C9.42533 10.7115 10.4437 9.66699 11.7 9.66699C12.9563 9.66699 13.9747 10.7115 13.9747 12Z"
                    stroke="#ffffff"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>{" "}
                </g>
              </svg>
            </Link>
          </div>
          <div className="mt-5">
            <h1 className="text-white font-bold text-2xl">
              {currentGroup?.name}
            </h1>
          </div>
          <div className="mt-2">
            <Link
              to={`/addfriend/${currentGroup?.id}`}
              className="btn btn-primary btn-soft mt-3 rounded-full"
            >
              <svg
                fill="#000000"
                height="18px"
                width="18px"
                version="1.1"
                id="Capa_1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 328.5 328.5"
                xml:space="preserve"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <g>
                    {" "}
                    <g>
                      {" "}
                      <polygon points="96.333,150.918 96.333,135.918 55.667,135.918 55.667,95.251 40.667,95.251 40.667,135.918 0,135.918 0,150.918 40.667,150.918 40.667,191.583 55.667,191.583 55.667,150.918 "></polygon>{" "}
                      <path d="M259.383,185.941H145.858c-38.111,0-69.117,31.006-69.117,69.117v39.928H328.5v-39.928 C328.5,216.948,297.494,185.941,259.383,185.941z M313.5,279.987H91.741v-24.928c0-29.84,24.276-54.117,54.117-54.117h113.524 c29.84,0,54.117,24.277,54.117,54.117L313.5,279.987L313.5,279.987z"></path>{" "}
                      <path d="M202.621,178.84c40.066,0,72.662-32.597,72.662-72.663s-32.596-72.663-72.662-72.663s-72.663,32.596-72.663,72.663 S162.555,178.84,202.621,178.84z M202.621,48.515c31.795,0,57.662,25.867,57.662,57.663s-25.867,57.663-57.662,57.663 c-31.796,0-57.663-25.868-57.663-57.663S170.825,48.515,202.621,48.515z"></path>{" "}
                    </g>{" "}
                    <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g>{" "}
                    <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g>{" "}
                    <g> </g> <g> </g> <g> </g>{" "}
                  </g>{" "}
                </g>
              </svg>{" "}
              Add member
            </Link>
          </div>
        </div>

        <h2 className="mt-2 px-4">You are all settled up in this group</h2>

        <div className=" flex gap-3 relative px-4 py-2 overflow-x-auto no-scrollbar">
          <button className="btn btn-primary rounded-full">Settle up</button>
          <button className="btn btn-primary rounded-full">Charts</button>
          <button className="btn btn-primary rounded-full">Balances</button>
          <button className="btn btn-primary rounded-full">Totals</button>
          <button className="btn btn-primary rounded-full">
            Convert to usd
          </button>
          <button className="btn btn-primary rounded-full">whiteboard</button>
          <button className="btn btn-primary rounded-full">Export</button>
        </div>

        <div className="space-y-4 px-4 py-2 max-h-[400px] overflow-y-auto no-scrollbar">
          {groupExpense.length > 0 ? (
            groupExpense.map((group) => (
              <Link to={`/expense/${group.id}`} className="mt-3">
                <div className="flex justify-between items-center bg-base-200 p-3 mt-3 rounded-lg transition">
                  <div className="flex gap-3">
                    <img src="/bg.svg" className="w-14 h-14" alt="group" />
                    <div>
                      <h2 className="text-white font-semibold">
                        {group?.description}
                      </h2>
                      <p className="text-gray-400 text-sm">
                        {" "}
                        <span> • Added By </span>
                        {group.user?.username}
                      </p>
                      <p className="text-gray-400 text-sm">
                        • {dayjs(group.createdAt).format("DD MMMM")}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-white font-bold">₹{group.total}</p>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="mt-5 text-center">
              <h2 className="text-white">You are all settled up</h2>
              <p className="text-gray-300">Tap to show settled expense</p>
            </div>
          )}
        </div>

        <div className="flex justify-end fixed bottom-22 right-3">
          <Link
            to={`/addexpense/${currentGroup.id}`}
            className="btn btn-secondary mt-5 rounded-full"
          >
            + Add expense
          </Link>
        </div>
        <DashboardFooter />
      </div>
    </>
  );
}
