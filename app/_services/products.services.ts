import { ProductType } from "../types/product.type";

 export async function getAllProducts(): Promise<{data:ProductType[]}|undefined> {
try{
let res =await fetch("https://ecommerce.routemisr.com/api/v1/products")
let data =await res.json()
console.log(data);
return data;
}
catch (error) {
  console.error("Error fetching products:", error);
    return undefined;
}
}

 export async function getProduct(id: string): Promise<{data:ProductType} | undefined> {
try{
let res =await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
let data =await res.json()
console.log(data);
return data
}
catch (error) {
  console.error("Error fetching products:", error);
    return undefined;
}
}