import { useParams, useNavigate, Link } from "react-router-dom";
import API from "@/api/api";
import { useEffect, useState } from "react";

export default function EditGroup() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [group, setGroup] = useState({
    name: "",
    type: "",
  });

  const fetchGroup = async () => {
    try {
      const data = await API.post("/group/current-group", { id });
      setGroup({
        name: data.data.name,
        type: data.data.type,
      });
    } catch (error) {
      console.error("Error fetching group:", error);
    }
  };

  useEffect(() => {
    fetchGroup();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put("/group/update", {
        id,
        name: group.name,
        type: group.type,
      });

      navigate(`/grouppage/${id}`);
    } catch (error) {
      console.error("Update Failed:", error);
    }
  };

  return (
    <div className="p-5">
      <div className="flex gap-3 items-center mb-5">
        <Link to={`/grouppage/${id}`}>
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
        <h1 className="text-xl font-bold">Edit Group</h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="text-gray-300">Group Name</label>
          <input
            type="text"
            value={group.name}
            onChange={(e) => setGroup({ ...group, name: e.target.value })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="text-gray-300">Type</label>
          <select
            value={group.type}
            onChange={(e) => setGroup({ ...group, type: e.target.value })}
            className="select select-bordered w-full"
          >
            <option value="">Select Type</option>
            <option value="trip">Trip</option>
            <option value="home">Home</option>
            <option value="couple">Couple</option>
            <option value="other">other</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Save Changes
        </button>
      </form>
    </div>
  );
}
