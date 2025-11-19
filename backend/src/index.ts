import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const PORT = process.env.PORT || 4000;

app.listen(4000, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
