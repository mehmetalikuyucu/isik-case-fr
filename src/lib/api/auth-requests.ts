import client from "./client";

export const login = async (email: string, password: string) => {
  const response = await client.post("/auth/login", { email, password });
  return response.data;
};

export const logout = async () => {
  const response = await client.post("/auth/logout");
  window.location.href = "/auth";
  return response.data;
};
export const signUp = async (fullName: string, email: string, password: string) => {
     
    const names = fullName.trim().split(" ");
    const firstName = names.slice(0, -1).join(" ") || names[0];
    const lastName = names.length > 1 ? names[names.length - 1] : "";
  const response = await client.post("/auth/register", { firstName, lastName, email, password });
  return response.data;
}
export const getProfile = async () => {
  const response = await client.get("/auth/profile");
  return response.data;
};
