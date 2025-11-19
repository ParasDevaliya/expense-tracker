import "react-datepicker/dist/react-datepicker.css";
import API from "@/api/api";
import { getUser } from "@/utils/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import z from "zod";
import { format } from "date-fns";

const formSchema = z.object({
  description: z
    .string()
    .min(1, "You must enter a description")
    .max(20, "Maximum 20 characters"),
  total: z.string("You must enter a amount"),
  date: z.string("select date"),
  note: z.string().optional(),
  file: z
    .any()
    .refine(
      (files) => !files || files?.length === 0 || files[0] instanceof File,
      "Invalid file selected"
    )
    .optional(),
});

const InvisibleInput = React.forwardRef(({ value, onClick, onChange }, ref) => (
  <input
    ref={ref}
    value={value}
    onClick={onClick}
    onChange={onChange}
    style={{
      opacity: 0,
      width: 0,
      height: 0,
      position: "absolute",
    }}
  />
));

export default function AddExpense() {
  const { id } = useParams();
  const user = getUser();
  const navigate = useNavigate();
  const datepickerRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [currentGroup, setCurrentGroup] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const fetchGroups = async () => {
    try {
      const data = await API.post("/group/current-group", { id });
      setCurrentGroup(data.data);
    } catch (error) {
      console.error("Error fetching groups:", error);
    }
  };
  
  useEffect(() => {
    fetchGroups();

    const today = new Date();
    setStartDate(today);

    const iso = today.toISOString().split("T")[0];
    setValue("date", iso);
  }, []);

  const onSubmit = async (data) => {
    // console.log("Form submitted:", data, user.id);

    try {
      const formData = new FormData();
      formData.append("description", data.description);
      formData.append("total", data.total);
      formData.append("date", data.date);
      formData.append("groupId", id);
      formData.append("userId", user.id);

      if (data.note) {
        formData.append("note", data.note);
      }
      if (data.file?.[0]) {
        formData.append("file", data.file[0]);
      }
      const res = await API.post("/expense/addexpense", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (res.status == 201) {
        navigate(`/grouppage/${id}`);
      }
    } catch (error) {
      console.log("something went to wrong", error);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-base-300 p-4">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex justify-between items-end">
            <div className="">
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
                        fill="#000000"
                      ></path>{" "}
                    </g>
                  </svg>
                </Link>
                <h1>Add expense</h1>
              </div>
            </div>
            <div>
              <button type="submit" className="btn btn-link">
                {" "}
                <svg
                  viewBox="0 0 24 24"
                  role="img"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-labelledby="okIconTitle"
                  stroke="#000000"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  fill="none"
                  color="#000000"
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
                    <title id="okIconTitle">Ok</title>{" "}
                    <polyline points="4 13 9 18 20 7"></polyline>{" "}
                  </g>
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-[30%_70%] items-end">
            <small className="">With you and : </small>
            <p className="font-semibold">{currentGroup?.name}</p>
          </div>

          <div className="mt-5 mx-auto">
            <div className="flex gap-5 items-end container">
              <label htmlFor="">
                <button className="btn btn-primary">
                  {" "}
                  <svg
                    viewBox="0 0 16 16"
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
                        d="M3 1L1.66667 5H0V8H1V15H3V13H13V15H15V8H16V5H14.3333L13 1H3ZM4 9C3.44772 9 3 9.44772 3 10C3 10.5523 3.44772 11 4 11C4.55228 11 5 10.5523 5 10C5 9.44772 4.55228 9 4 9ZM11.5585 3H4.44152L3.10819 7H12.8918L11.5585 3ZM12 9C11.4477 9 11 9.44772 11 10C11 10.5523 11.4477 11 12 11C12.5523 11 13 10.5523 13 10C13 9.44772 12.5523 9 12 9Z"
                        fill="#ffffff"
                      ></path>{" "}
                    </g>
                  </svg>
                </button>
              </label>
              <input
                id="description"
                type="text"
                placeholder="Enter a description"
                className="input input-primary bg-transparent mt-5"
                {...register("description")}
              />
              {errors.description && (
                <span className="text-red-500 text-sm mt-2 block">
                  {errors.description.message}
                </span>
              )}
            </div>
            <div className="flex gap-5 items-end container">
              <label htmlFor="">
                {" "}
                <button className="btn btn-primary">
                  {" "}
                  <svg
                    viewBox="0 0 24 24"
                    fill="#ffffff"
                    xmlns="http://www.w3.org/2000/svg"
                    width="35px"
                    height="35px"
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
                        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM12.75 6C12.75 5.58579 12.4142 5.25 12 5.25C11.5858 5.25 11.25 5.58579 11.25 6V6.31673C9.61957 6.60867 8.25 7.83361 8.25 9.5C8.25 11.4172 10.0628 12.75 12 12.75C13.3765 12.75 14.25 13.6557 14.25 14.5C14.25 15.3443 13.3765 16.25 12 16.25C10.6235 16.25 9.75 15.3443 9.75 14.5C9.75 14.0858 9.41421 13.75 9 13.75C8.58579 13.75 8.25 14.0858 8.25 14.5C8.25 16.1664 9.61957 17.3913 11.25 17.6833V18C11.25 18.4142 11.5858 18.75 12 18.75C12.4142 18.75 12.75 18.4142 12.75 18V17.6833C14.3804 17.3913 15.75 16.1664 15.75 14.5C15.75 12.5828 13.9372 11.25 12 11.25C10.6235 11.25 9.75 10.3443 9.75 9.5C9.75 8.65573 10.6235 7.75 12 7.75C13.3765 7.75 14.25 8.65573 14.25 9.5C14.25 9.91421 14.5858 10.25 15 10.25C15.4142 10.25 15.75 9.91421 15.75 9.5C15.75 7.83361 14.3804 6.60867 12.75 6.31673V6Z"
                        fill="#fffff "
                      ></path>{" "}
                    </g>
                  </svg>
                </button>
              </label>
              <input
                id="total"
                type="text"
                placeholder="₹ 0.00"
                className="input input-primary bg-transparent mt-5"
                {...register("total")}
              />
              {errors.total && (
                <span className="text-red-500 text-sm mt-2 block">
                  {errors.total.message}
                </span>
              )}
            </div>
          </div>

          <div className="fixed bottom-0 left-0 w-full z-50">
            <div className="p-5">
              <div className="items-center grid grid-cols-2 w-full">
                <div className="flex gap-2">
                  <svg
                    fill="#000000"
                    viewBox="-3 0 32 32"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    stroke="#000000"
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
                      <title>group</title>{" "}
                      <path d="M20.906 20.75c1.313 0.719 2.063 2 1.969 3.281-0.063 0.781-0.094 0.813-1.094 0.938-0.625 0.094-4.563 0.125-8.625 0.125-4.594 0-9.406-0.094-9.75-0.188-1.375-0.344-0.625-2.844 1.188-4.031 1.406-0.906 4.281-2.281 5.063-2.438 1.063-0.219 1.188-0.875 0-3-0.281-0.469-0.594-1.906-0.625-3.406-0.031-2.438 0.438-4.094 2.563-4.906 0.438-0.156 0.875-0.219 1.281-0.219 1.406 0 2.719 0.781 3.25 1.938 0.781 1.531 0.469 5.625-0.344 7.094-0.938 1.656-0.844 2.188 0.188 2.469 0.688 0.188 2.813 1.188 4.938 2.344zM3.906 19.813c-0.5 0.344-0.969 0.781-1.344 1.219-1.188 0-2.094-0.031-2.188-0.063-0.781-0.188-0.344-1.625 0.688-2.25 0.781-0.5 2.375-1.281 2.813-1.375 0.563-0.125 0.688-0.469 0-1.656-0.156-0.25-0.344-1.063-0.344-1.906-0.031-1.375 0.25-2.313 1.438-2.719 1-0.375 2.125 0.094 2.531 0.938 0.406 0.875 0.188 3.125-0.25 3.938-0.5 0.969-0.406 1.219 0.156 1.375 0.125 0.031 0.375 0.156 0.719 0.313-1.375 0.563-3.25 1.594-4.219 2.188zM24.469 18.625c0.75 0.406 1.156 1.094 1.094 1.813-0.031 0.438-0.031 0.469-0.594 0.531-0.156 0.031-0.875 0.063-1.813 0.063-0.406-0.531-0.969-1.031-1.656-1.375-1.281-0.75-2.844-1.563-4-2.063 0.313-0.125 0.594-0.219 0.719-0.25 0.594-0.125 0.688-0.469 0-1.656-0.125-0.25-0.344-1.063-0.344-1.906-0.031-1.375 0.219-2.313 1.406-2.719 1.031-0.375 2.156 0.094 2.531 0.938 0.406 0.875 0.25 3.125-0.188 3.938-0.5 0.969-0.438 1.219 0.094 1.375 0.375 0.125 1.563 0.688 2.75 1.313z"></path>{" "}
                    </g>
                  </svg>

                  <p className="capitalize">{currentGroup.name}</p>
                </div>
                <div className="flex justify-around items-center">
                  <div className="right-44 absolute top-5">
                    <DatePicker
                      ref={datepickerRef}
                      selected={startDate}
                      onChange={(date) => {
                        setStartDate(date);
                        setValue("date", format(date, "dd-MM-yyyy"));

                        setOpen(false);
                      }}
                      open={open}
                      onClickOutside={() => setOpen(false)}
                      customInput={<InvisibleInput />}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-lg btn-circle"
                    onClick={() => setOpen(!open)}
                  >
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
                          d="M8.25 3.75H6.75V5.25H4.5L3.75 6V19.5L4.5 20.25H19.5L20.25 19.5V6L19.5 5.25H17.25V3.75H15.75V5.25H8.25V3.75ZM5.25 9.75V6.75H18.75V9.75H5.25ZM5.25 11.25V18.75H18.75V11.25H5.25Z"
                          fill="#ffffff"
                        ></path>{" "}
                      </g>
                    </svg>
                  </button>

                  <button
                    className="btn btn-lg btn-circle"
                    type="button"
                    onClick={() =>
                      document.getElementById("my_modal_6").showModal()
                    }
                  >
                    <svg
                      aria-label="Camera"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="#ffffff"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
                      />
                    </svg>
                  </button>
                  <dialog
                    id="my_modal_6"
                    className="modal modal-bottom sm:modal-middle"
                  >
                    <div className="modal-box">
                      <h3 className="font-bold text-lg">Upload file</h3>
                      {/* <p className="py-4">
                        Press ESC key or click the button below to close
                      </p> */}

                      <div className="modal-action flex flex-col">
                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          className="file-input file-input-primary bg-transparent mt-5 w-full"
                          {...register("file")}
                        />
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() =>
                            document.getElementById("my_modal_6").close()
                          }
                        >
                          Ok
                        </button>
                      </div>
                    </div>
                  </dialog>

                  <button
                    className="btn btn-lg btn-circle"
                    type="button"
                    onClick={() =>
                      document.getElementById("my_modal_5").showModal()
                    }
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      stroke="#ffffff"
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
                        <g id="File / Note_Edit">
                          {" "}
                          <path
                            id="Vector"
                            d="M10.0002 4H7.2002C6.08009 4 5.51962 4 5.0918 4.21799C4.71547 4.40973 4.40973 4.71547 4.21799 5.0918C4 5.51962 4 6.08009 4 7.2002V16.8002C4 17.9203 4 18.4801 4.21799 18.9079C4.40973 19.2842 4.71547 19.5905 5.0918 19.7822C5.5192 20 6.07899 20 7.19691 20H16.8031C17.921 20 18.48 20 18.9074 19.7822C19.2837 19.5905 19.5905 19.2839 19.7822 18.9076C20 18.4802 20 17.921 20 16.8031V14M16 5L10 11V14H13L19 8M16 5L19 2L22 5L19 8M16 5L19 8"
                            stroke="#ffffff"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></path>{" "}
                        </g>{" "}
                      </g>
                    </svg>
                  </button>
                  <dialog
                    id="my_modal_5"
                    className="modal modal-bottom sm:modal-middle"
                  >
                    <div className="modal-box">
                      <h3 className="font-bold text-lg">Notes</h3>
                      {/* <p className="py-4">Notes</p> */}
                      <div className="modal-action flex flex-col">
                        <input
                          id="total"
                          type="text"
                          placeholder="Enter note"
                          className="input input-primary bg-transparent mt-5 w-full"
                          {...register("note")}
                        />
                        {errors.note && (
                          <span className="text-red-500 text-sm mt-2 block">
                            {errors.note.message}
                          </span>
                        )}
                        <button
                          className="btn btn-primary"
                          type="button"
                          onClick={() =>
                            document.getElementById("my_modal_5").close()
                          }
                        >
                          Ok
                        </button>
                      </div>
                    </div>
                  </dialog>

                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
