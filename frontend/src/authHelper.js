// src/authHelper.js
import { jwtDecode } from "jwt-decode";

export const getCurrentUser = () => {
  const token = localStorage.getItem("token");
    console.log("🔹 Stored token:", token);
  if (!token) return null;

  try {
    const decoded = jwtDecode(token)
    console.log("🔹 Decoded token:", decoded);
    return decoded; // gives { id, email, iat, exp }
  } catch {
    return null;
  }
};

export const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/login"; // redirect to login
};
