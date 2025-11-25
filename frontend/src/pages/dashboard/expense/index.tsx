import { Link, useParams } from "react-router-dom";
import API from "@/api/api";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getUser } from "@/utils/auth";
import z from "zod";

const formSchema = z.object({
  text: z.string().min(1, "You must enter a comment"),
});

export default function ExpensePage() {
  const { id } = useParams();
  const user = getUser();
  const [groupExpense, setGroupExpense] = useState<any[]>([]);
  const [comments, setComments] = useState([]);
  const [reload, setReload] = useState(false);

  console.log(groupExpense);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const fetchGroupExpense = async () => {
    try {
      const data = await API.get("/expense/getexpensedetails", {
        params: { id },
      });
      // console.log(data, "data 123");
      setGroupExpense(data.data);
    } catch (error) {
      console.error("Error fetching groups expense :", error);
    }
  };

  useEffect(() => {
    fetchGroupExpense();
  }, [reload]);

  useEffect(() => {
    const fetchComments = async () => {
      const res = await API.get(`/comment/getcomment/${id}`);
      // console.log(res.data, "data jkdjalsjdl");
      setComments(res.data);
    };
    fetchComments();
  }, [id, reload]);

  const onSubmit = async (data) => {
    const res = await API.post(`/comment/${id}`, { data });
    reset(); // ← Clears the input field!
    setReload((prev) => !prev);
    fetchGroupExpense();
  };

  return (
    <>
      <div className="min-h-screen bg-base-300">
        <div className="space-y-4">
          {groupExpense.length > 0 ? (
            groupExpense.map((group) => (
              <div>
                <div className="bg-base-200 px-4 py-2">
                  <div className="flex gap-3 items-end justify-between">
                    <div className=" flex gap-3 items-center">
                      <div className="">
                        <Link to={`/grouppage/${group.group.id}`}>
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
                      <div className="">
                        <h1 className="text-white font-bold text-2xl capitalize">
                          {group?.description}
                        </h1>
                      </div>
                    </div>
                    <div>
                      {" "}
                      <Link to={`/editexpense/${group?.id}`}>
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
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 mt-3 rounded-lg transition p-5">
                  <div className="flex flex-col gap-2">
                    <img src="/bg.svg" className="w-14 h-14" alt="group" />
                    <div className="flex flex-col gap-2">
                      <h2 className=" font-bold text-2xl">
                        Total : {group?.total}
                      </h2>
                      <p className="text-gray-400 text-sm">
                        {" "}
                        <span> • Added By </span>
                        {group.user?.username}
                        <span> on </span>
                        {group.date}
                      </p>
                      <p className="text-gray-400 text-sm">
                        • You paid : {group.total}
                      </p>
                      <p className="text-gray-400 text-sm">
                        • You owe : {group.total}
                      </p>
                      {group.note && (
                        <p className="text-gray-400 text-sm">
                          • Notes : {group.note}
                        </p>
                      )}
                      {group.subExpense?.length > 0 && (
                        <>
                          <p className="font-medium text-gray-400">
                            • Sub Expense Items :
                          </p>
                          <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 w-full">
                            <table className="table w-full">
                              <thead>
                                <tr>
                                  <th></th>
                                  <th>Name</th>
                                  <th>Qty</th>
                                  <th>Price</th>
                                </tr>
                              </thead>
                              <tbody>
                                {/* row 1 */}
                                {group.subExpense[0].items?.map(
                                  (item, index) => (
                                    <tr>
                                      <th>{index + 1}</th>
                                      <td>{item.item}</td>
                                      <td>{item.qty}</td>
                                      <td> {item.price}</td>
                                    </tr>
                                  )
                                )}
                              </tbody>
                            </table>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="mt-5 text-center">
              <h2 className="text-white">You are all settled up</h2>
              <p className="text-gray-300">Tap to show settled expense</p>
            </div>
          )}
        </div>
        <div className="fixed bottom-0 left-0 w-fullshadow-sm z-50 w-full px-3 pb-3">
          <div className="space-y-4 mt-6 overflow-y-auto max-h-[300px] no-scrollbar">
            {comments.map((c) => {
              const isCurrentUser = c.user.id === user.id;

              return (
                <div
                  key={c.id}
                  className={`chat ${
                    isCurrentUser ? "chat-end" : "chat-start"
                  }`}
                >
                  <div
                    className={`chat-bubble ${
                      isCurrentUser
                        ? "chat-bubble-primary"
                        : "chat-bubble-secondary"
                    }`}
                  >
                    {c.text}
                  </div>
                  <p className="text-xs opacity-60 mt-1">
                    {isCurrentUser ? "You" : c.user.username}
                  </p>
                </div>
              );
            })}
          </div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex gap-2">
              {" "}
              <input
                type="text"
                className="input"
                placeholder="Add a comment"
                {...register("text")}
              />
              {errors.text && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.text.message}
                </span>
              )}
              <button className="btn btn-primary">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  width="20px"
                  height="20px"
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
                      d="M10.3009 13.6949L20.102 3.89742M10.5795 14.1355L12.8019 18.5804C13.339 19.6545 13.6075 20.1916 13.9458 20.3356C14.2394 20.4606 14.575 20.4379 14.8492 20.2747C15.1651 20.0866 15.3591 19.5183 15.7472 18.3818L19.9463 6.08434C20.2845 5.09409 20.4535 4.59896 20.3378 4.27142C20.2371 3.98648 20.013 3.76234 19.7281 3.66167C19.4005 3.54595 18.9054 3.71502 17.9151 4.05315L5.61763 8.2523C4.48114 8.64037 3.91289 8.83441 3.72478 9.15032C3.56153 9.42447 3.53891 9.76007 3.66389 10.0536C3.80791 10.3919 4.34498 10.6605 5.41912 11.1975L9.86397 13.42C10.041 13.5085 10.1295 13.5527 10.2061 13.6118C10.2742 13.6643 10.3352 13.7253 10.3876 13.7933C10.4468 13.87 10.491 13.9585 10.5795 14.1355Z"
                      stroke="#ffffff"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>{" "}
                  </g>
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
