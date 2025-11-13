import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function InvitePage() {
  const { token } = useParams();
  const [message, setMessage] = useState("Checking invite...");
  const navigate = useNavigate();

  console.log(token, "token");

  useEffect(() => {
    async function handleInvite() {
      try {
        console.log("here");
        const res = await axios.get(
          `http://localhost:4000/api/invite/accept/${token}`
        );
        if (res.data.needsRegistration) {
          // redirect to register with prefilled email + groupId
          console.log(res.data, res.data.groupId,"herefGJ");
          navigate(
            `/register?email=${res.data.email}&groupId=${res.data.groupId}`
          );
        } else {
          setMessage("✅ You’ve successfully joined the group!");
        }
      } catch (err: any) {
        setMessage(err.response?.data?.message || "Invalid or expired invite");
      }
    }
    handleInvite();
  }, [token]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <p className="text-xl">{message}</p>
    </div>
  );
}
