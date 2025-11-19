import axios from "axios";

const token = localStorage.getItem("token");

const API = axios.create({
  baseURL: "http://192.168.1.17:4000/api",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`, // ✅ correct way
  },
});

export default API;
