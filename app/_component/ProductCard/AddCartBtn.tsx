"use client";

import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { AddCartBtnProps } from "./ProductCard.type";
import axios from "axios";
import { toast } from "sonner";
import { Loader } from "lucide-react";

export default function AddCartBtn({ prodectId }: AddCartBtnProps) {
  const [loading, setLoading] = useState(false);

  async function addCart() {
    setLoading(true);

    try {
      console.log("id", prodectId);

      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v2/cart",
        {
          productId: prodectId,
        },
        {
          headers: {
            token:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5OGRjMGYzOTk1MDc2YWFlNDRmNTEwMSIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzcwODk3NjUxLCJleHAiOjE3Nzg2NzM2NTF9.6ZM7Ku7WkmSM-Cd-G3fcaU-DMSu1UXCt-ZvrCAixovc",
          },
        }
      );

      console.log(data);

      if (data.status === "success") {
        toast.success("Product added to cart successfully 🛒", {
          description: "You can review it from your cart page.",
          position: "top-center",
        });
      }
    } catch (error) {
      console.error("Add to cart error:", error);

      toast.error("Something went wrong ❌", {
        description: "Please try again.",
        position: "top-center",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      onClick={addCart}
      variant="secondary"
      disabled={loading}
      className="w-full mt-4 cursor-pointer flex items-center justify-center gap-2"
    >
      {loading && <Loader className="animate-spin w-4 h-4" />}
      {loading ? "Adding..." : "Add to Cart 🛒"}
    </Button>
  );
}