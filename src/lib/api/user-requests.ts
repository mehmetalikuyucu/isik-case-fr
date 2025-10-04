import client from "./client";

// get all users
export const getAllUsers = async () => {
  const response = await client.get("/user");
  return response.data;
};