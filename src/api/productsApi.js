import client from "./client";

export const getCategories = async ({ signal } = {}) => {
  const { data } = await client.get("/products/categories", { signal });
  return data;
};

export const getProducts = async ({ limit = 0, signal } = {}) => {
  const { data } = await client.get("/products", { params: { limit }, signal });
  return data.products;
};

export const getProductsByCategory = async (
  slug,
  { limit = 12, skip = 0, signal },
) => {
  const { data } = await client.get(`/products/category/${slug}`, {
    params: { limit, skip },
    signal,
  });
  return data;
};

export const getProductById = async (id, { signal } = {}) => {
  const { data } = await client.get(`/products/${id}`, { signal });
  return data;
};

export const getTopRatedProducts = async ({ limit = 10, signal } = {}) => {
  const { data } = await client.get("/products", {
    params: { sortBy: "rating", order: "desc", limit },
    signal,
  });
  return data.products;
};
