import Image from "next/image";
import { getBrand } from "@/app/_services/brandDetails";

type BrandDetailsProps = {
  params: {
    id: string;
  };
};

export default async function BrandDetails({ params }: BrandDetailsProps) {
  const brandData = await getBrand(params.id);
  const brand = brandData?.data?.data;

  if (!brand) {
    throw new Error("Failed to load brand");
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="bg-white shadow-lg rounded-xl p-8 flex flex-col items-center gap-6">

        <div className="relative w-48 h-48">
          <Image
            src={brand.image}
            alt={brand.name}
            fill
            className="object-contain"
          />
        </div>

        <h1 className="text-3xl font-bold text-emerald-600">
          {brand.name}
        </h1>

        <p className="text-gray-600 text-center max-w-xl">
          {brand.slug}
        </p>
      </div>
    </div>
  );
}