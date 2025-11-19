import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import z from "zod";
import API from "@/api/api";
import { Link, useNavigate } from "react-router-dom";

export const formSchema = z.object({
  username: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  mobile: z.string().min(10, "Mobile is required"),
  password: z.string().optional(), // optional update
});

export default function EditProfile() {
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  // 🔵 Fetch current user
  useEffect(() => {
    API.get("/auth/me").then((res) => {
      reset(res.data.user);
      setLoading(false);
    });
  }, []);

  const onSubmit = async (data) => {
    try {
      const res = await API.put("/auth/update-profile", data);
      console.log(res, "res");
      setLoading(true);
      if (res.status == 200) {
        navigate("/profile");
      }
    } catch (error) {
      alert("Failed to update profile");
      console.log(error);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="flex gap-3 items-center mb-5">
        <Link to="/profile">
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
        <h2 className="text-xl font-bold">Edit Profile</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="" className="label">
            Username
          </label>
          <input
            placeholder="Username"
            className="input input-primary bg-transparent mt-2"
            {...register("username")}
          />
          {errors.username && (
            <p className="text-red-500 text-sm">{errors.username.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="" className="label">
            Email
          </label>
          <input
            placeholder="Email"
            className="input input-primary bg-transparent mt-2"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="" className="label">
            Mobile Number
          </label>
          <input
            placeholder="Mobile"
            className="input input-primary bg-transparent mt-2"
            {...register("mobile")}
          />
          {errors.mobile && (
            <p className="text-red-500 text-sm">{errors.mobile.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="" className="label">
            Password
          </label>
          <input
            type="password"
            placeholder="New Password (optional)"
            className="input input-primary bg-transparent mt-2"
            {...register("password")}
          />
        </div>

        <button type="submit" className="w-full btn btn-primary">
          Save Changes
        </button>
      </form>
    </div>
  );
}
