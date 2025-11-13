import { getUser } from "@/utils/auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import API from "@/api/api";
import { useNavigate } from "react-router-dom";

const formSchema = z.object({
  groupname: z
    .string()
    .min(1, "Group name is required")
    .max(20, "Maximum 20 characters"),
  type: z
    .enum(["trip", "home", "couple", "other"])
    .refine((val) => val, { message: "Please select a group type" }),
});

export default function AddGroup() {
  const user = getUser();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data) => {
    console.log("Form submitted:", data, user.id);
    const res = await API.post("/group/addgroup", { data, userId: user.id });
    if (res.status == 201) {
      navigate("/dashboard");
    }
  };

  const selectedType = watch("type");
  // console.log(selectedType, "type");

  return (
    <div className="min-h-screen bg-base-300 p-4 text-white">
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 -0.5 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              stroke="#ffffff"
              width="25px"
              height="25px"
            >
              <path
                d="M6.97 16.47a.75.75 0 1 0 1.06 1.06L6.97 16.47Zm6.06-3.94a.75.75 0 0 0-1.06-1.06l1.06 1.06ZM11.97 11.47a.75.75 0 1 0 1.06 1.06l-1.06-1.06ZM18.03 7.53a.75.75 0 0 0-1.06-1.06l1.06 1.06ZM13.03 11.47a.75.75 0 0 0-1.06 1.06l1.06-1.06ZM16.97 17.53a.75.75 0 1 0 1.06-1.06l-1.06 1.06ZM8.03 6.47a.75.75 0 0 0-1.06 1.06l1.06-1.06Zm0 11.06 5-5-1.06-1.06-5 5 1.06 1.06Zm5-5 5-5-1.06-1.06-5 5 1.06 1.06Zm-1.06 1.06 5 5 1.06-1.06-5-5-1.06 1.06Zm1.06-1.06-5-5-1.06 1.06 5 5 1.06-1.06Z"
                fill="#ffffff"
              ></path>
            </svg>
            <h1 className="text-lg font-semibold">Create a Group</h1>
          </div>
          <button
            type="submit"
            className="btn btn-link text-white no-underline"
          >
            Done
          </button>
        </div>

        {/* Group Name Input */}
        <div className="mt-6 flex gap-3 items-end">
          <button type="button" className="btn btn-primary">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              stroke="#ffffff"
              width="25px"
              height="25px"
            >
              <path
                d="M13 5H9.33c-.53 0-1.04.21-1.42.59L7.09 6.41C6.71 6.79 6.2 7 5.67 7H4C2.9 7 2 7.9 2 9v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V12M17 5h6M20 8V2M11 18a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="flex flex-col">
            <label htmlFor="groupname" className="mb-1">
              Group Name
            </label>
            <input
              id="groupname"
              type="text"
              placeholder="Enter group name"
              className="input input-primary bg-transparent text-white placeholder-gray-400"
              {...register("groupname")}
            />
            {errors.groupname && (
              <span className="text-red-500 text-sm mt-1">
                {errors.groupname.message}
              </span>
            )}
          </div>
        </div>

        <hr className="my-6 border-gray-600" />

        {/* Group Type Radios */}
        <div>
          <label className="block mb-3">Select Group Type</label>
          <div className="flex flex-wrap gap-3">
            {["trip", "home", "couple", "other"].map((type) => (
              <label
                key={type}
                htmlFor={type}
                className={`btn cursor-pointer capitalize ${
                  selectedType === type
                    ? "btn-base-300 text-white"
                    : "btn-primary opacity-70 hover:opacity-100"
                }`}
              >
                <input
                  type="radio"
                  id={type}
                  value={type}
                  {...register("type")}
                  className="hidden"
                />
                {type}
              </label>
            ))}
          </div>
          {errors.type && (
            <span className="text-red-500 text-sm mt-2 block">
              {errors.type.message}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
