import axios from "axios";

const BASE_URL = "https://ecommerce.routemisr.com/api/v2/cart";

const token =
  "حط هنا نفس التوكن اللي عندك"; // مؤقتًا

export function getUserCart() {
  return axios.get(BASE_URL, {
    headers: { token },
  });
}

export function updateCartItem(productId: string, count: number) {
  return axios.put(
    BASE_URL,
    { productId, count },
    {
      headers: { token },
    }
  );
}

export function removeCartItem(productId: string) {
  return axios.delete(`${BASE_URL}/${productId}`, {
    headers: { token },
  });
}