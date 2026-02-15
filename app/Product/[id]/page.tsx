import React from 'react'
import Image from 'next/image'
import { getProduct } from '@/app/_services/products.services';
import AddCartBtn from '@/app/_component/ProductCard/AddCartBtn';

type ProductDetailsPropsType = {
  params: {
    id: string;
  };
};

export default async function page(props: ProductDetailsPropsType) {

  const data = await props.params;
  const productData = await getProduct(data.id);
  const product = productData?.data;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <p className="text-gray-700 text-xl font-medium">Product Not Found 😔</p>
      </div>
    );
  }

  return (
    <>
      <div className='min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 p-8 animate-fadeIn'>
        <div className='max-w-6xl mx-auto bg-white/90 backdrop-blur-xl rounded-3xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8'>

          {/* Image Section */}
          <div className='flex items-center justify-center relative group'>
            {/* Glow effect */}
            <div className='absolute inset-0 bg-gradient-to-tr from-emerald-200/40 via-transparent to-amber-200/40 rounded-2xl blur-3xl opacity-60' />

            <Image
              src={product.imageCover}
              alt={product.title}
              width={600}
              height={600}
              className='relative z-10 w-full h-96 object-contain rounded-2xl transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1 shadow-lg'
              priority
            />
          </div>

          {/* Info Section */}
          <div className='flex flex-col justify-between'>
            <div>
              <h1 className='text-3xl md:text-4xl font-extrabold mb-4 bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent'>
                {product.title}
              </h1>

              <p className='text-gray-700 mb-6 leading-relaxed text-lg'>
                {product.description}
              </p>

              <div className='space-y-3 text-gray-800'>
                <p><span className='font-semibold'>Brand: </span>{product.brand?.name}</p>
                <p><span className='font-semibold'>Category: </span>{product.category?.name}</p>
              </div>
            </div>

            <div className='mt-8 border-t pt-6'>
              <p className='text-3xl md:text-4xl font-extrabold text-emerald-600 mb-6'>
                ${product.priceAfterDiscount || product.price}
              </p>

              {/* <button className='w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black font-bold py-4 rounded-2xl transition-all duration-500 hover:shadow-xl hover:-translate-y-1 active:scale-95'>
                Add to Cart 🛒
              </button> */}
<AddCartBtn prodectId={productData.data._id}/>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}