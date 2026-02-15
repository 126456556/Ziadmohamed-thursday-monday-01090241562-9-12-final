import axios from "axios";

export async function getBrand(id: string) {
  return axios.get(`https://ecommerce.routemisr.com/api/v1/brands/${id}`);
}