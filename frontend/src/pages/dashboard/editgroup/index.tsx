import { useParams, useNavigate } from "react-router-dom";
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
      <h1 className="text-xl font-bold text-white">Edit Group</h1>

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
