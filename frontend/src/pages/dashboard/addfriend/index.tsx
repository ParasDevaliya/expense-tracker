import API from "@/api/api";
import DashboardHeder from "@/components/dashboard-components/header";
import { getUser } from "@/utils/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import z from "zod";

const formSchema = z
  .object({
    email: z.email("Email address is required"),
  })
  .required();

export default function AddFriend() {
  const user = getUser();
  const navigate = useNavigate();
  const { groupId } = useParams();
  console.log(groupId, "groupid");

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data) => {
    const res = await API.post("/invite/send", {
      ...data, // email will come here
      groupId,
    });
    console.log("Form submitted:", res.statusText);
    if (res.statusText === "OK") {
      navigate("/dashboard");
    }
  };

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <div className="flex justify-between items-end mt-5 p-2">
          <div className="">
            <div className="flex gap-3">
              <Link to="/selectgroup">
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
              <h1>Send invite</h1>
            </div>
          </div>
        </div>
        <div className="flex-grow relative p-4 pb-20 bg-base-300">
          <div className="flex  flex-col justify-between ">
            <div>
              <div>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="flex gap-3 mt-5 items-center w-full">
                    <div className="flex flex-col w-full">
                      <label htmlFor="email" className="mb-1">
                        Email
                      </label>
                      <input
                        id="groupname"
                        type="text"
                        placeholder="Enter Email"
                        className="input input-primary bg-transparent text-white placeholder-gray-400"
                        {...register("email")}
                      />
                      {errors.email && (
                        <span className="text-red-500 text-sm mt-1">
                          {errors.email.message}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <button className="btn btn-primary rounded-full mt-5">
                      <svg
                        fill="#ffffff"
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
                            <g> </g> <g> </g> <g> </g> <g> </g> <g> </g>{" "}
                            <g> </g> <g> </g> <g> </g> <g> </g> <g> </g>{" "}
                            <g> </g> <g> </g> <g> </g> <g> </g> <g> </g>{" "}
                          </g>{" "}
                        </g>
                      </svg>{" "}
                      Send invite
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
