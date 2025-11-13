export function getUser() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  // Optional: decode JWT if needed
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.user;
  } catch {
    return null;
  }
}
