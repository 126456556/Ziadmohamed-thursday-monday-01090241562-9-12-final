import { getBrands } from "@/app/_services/brand.services";
import Image from "next/image";
import Link from "next/link";

export default async function Page() {
  const brands = await getBrands();

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">All Brands</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {brands.map((brand: any) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="border p-4 rounded-xl hover:scale-105 transition"
          >
            <Image
              src={brand.image}
              alt={brand.name}
              width={200}
              height={200}
              className="mx-auto"
            />
            <h2 className="text-center mt-2 font-semibold">
              {brand.name}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  );
}