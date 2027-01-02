import client from "./client";

export const syncCart = async (userId, items) => {
  const { data } = await client.get(`/carts/user/${userId}`);
  const cart = data.carts[0];
  const products = items.map(({ id, quantity }) => ({ id, quantity }));

  // Add
  if (!cart) {
    if (products.length) await client.post("/carts/add", { userId, products });
    return;
  }

  // Delete
  if (!products.length) {
    await client.delete(`/carts/${cart.id}`);
    return;
  }

  // Update
  await client.put(`/carts/${cart.id}`, { merge: false, products });
};
