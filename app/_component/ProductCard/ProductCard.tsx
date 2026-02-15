import Link from "next/link";
import { ProductCardProps } from "./ProductCard.type";
import Image from "next/image";
import AddCartBtn from "./AddCartBtn";

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <>
      <div
        className="
        group relative overflow-hidden
        bg-white border border-gray-200 rounded-3xl
        shadow-sm
        hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]
        transition-all duration-700 ease-out
        hover:-translate-y-3
        animate-cardEntry
        "
      >
        <Link href={`/Product/${product._id}`} className="block p-5">

          {/* Image */}
          <div className="relative w-full h-56 flex items-center justify-center mb-5 overflow-hidden rounded-2xl">
            <Image
              width={200}
              height={200}
              src={product.imageCover}
              alt={product.title}
              className="
              object-contain
              transition-all duration-700 ease-out
              group-hover:scale-125
              group-hover:rotate-1
              "
            />

            {/* Glass shine */}
            <div
              className="
              absolute inset-0
              bg-gradient-to-tr from-transparent via-white/30 to-transparent
              opacity-0
              group-hover:opacity-100
              transition-opacity duration-700
              "
            />
          </div>

          {/* Title */}
          <h2
            className="
            text-lg font-semibold text-gray-800
            mb-2
            transition-colors duration-300
            group-hover:text-emerald-600
            "
          >
            {product.title.split(" ").slice(0, 3).join(" ")}
          </h2>

          {/* Old price */}
          {product.priceAfterDiscount && (
            <div className="flex items-center gap-3 mb-1">
              <h4 className="line-through text-gray-400 text-sm">
                {product.price} EGP
              </h4>
            </div>
          )}

          {/* Price */}
          <h3
            className="
            text-2xl font-bold text-emerald-600 mb-3
            transition-transform duration-300
            group-hover:scale-105
            "
          >
            {product.priceAfterDiscount || product.price} EGP
          </h3>

          {/* Meta */}
          <p className="text-sm text-gray-600 mb-1">
            <span className="font-medium">Brand:</span> {product.brand?.name}
          </p>

          <p className="text-sm text-gray-600">
            <span className="font-medium">Category:</span>{" "}
            {product.category?.name}
          </p>

          {/* Discount badge */}
          {product.priceAfterDiscount && (
            <div
              className="
              absolute top-4 left-4
              bg-red-500 text-white
              px-4 py-1.5
              rounded-full text-xs font-bold
              shadow-lg
              animate-bounceSoft
              "
            >
              -
              {Math.round(
                ((product.price - product.priceAfterDiscount) /
                  product.price) *
                  100
              )}
              %
            </div>
          )}
        </Link>

        {/* Add to cart */}
        <div
          className="
          p-5 pt-0
          opacity-0 translate-y-6
          group-hover:opacity-100 group-hover:translate-y-0
          transition-all duration-700 delay-200
          "
        >
          <AddCartBtn prodectId={product._id}/>
        </div>
      </div>
    </>
  );
}