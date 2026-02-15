import ProductCard from "./_component/ProductCard/ProductCard";
import { getAllProducts } from "./_services/products.services";
import Link from "next/link";

export default async function Home() {
  const allProducts = await getAllProducts();

  if (!allProducts?.data) {
    return <div>Failed to load products</div>;
  }

  return <>
   <div className="p-6">

      <div className="md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {allProducts.data.map((product: any) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>

  </>;
}