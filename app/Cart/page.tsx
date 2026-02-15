"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function CartPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  async function loadCart() {
    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v2/cart",
        {
          headers: {
            token: session?.user.accessToken,
          },
        }
      );
      setCart(data.data);
    } catch {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!session) {
      router.push("/login");
    } else {
      loadCart();
    }
  }, [session]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!cart) return null;

  return (
    <div className="min-h-screen p-10">
      {cart.products.map((item: any) => (
        <div key={item._id} className="flex gap-4 mb-6">
          <Image
            src={item.product.imageCover}
            alt={item.product.title}
            width={100}
            height={100}
          />
          <div>
            <h2>{item.product.title}</h2>
            <p>{item.price} EGP</p>
          </div>
        </div>
      ))}

      <h2 className="text-2xl font-bold">
        Total: {cart.totalCartPrice} EGP
      </h2>
    </div>
  );
}