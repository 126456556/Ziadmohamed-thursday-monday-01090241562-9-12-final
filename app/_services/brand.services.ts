import api from "./api";

export async function getBrands() {
  const res = await api.get("/brands");
  return res.data.data;
}

export async function getBrand(id: string) {
  const res = await api.get(`/brands/${id}`);
  return res.data.data;
}

