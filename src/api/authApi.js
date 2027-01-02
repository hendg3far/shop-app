import client from "./client";

export const loginUser = async ({ username, password }) => {
  const { data } = await client.post("/auth/login", { username, password });
  return data;
};
