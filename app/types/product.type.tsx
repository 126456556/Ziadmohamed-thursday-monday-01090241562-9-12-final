
export type ProductType = {
  _id: string;
name: string;
  description: string;
  price: number;
priceAfterDiscount?: number;
  imageCover: string;
  title: string;
    category: categoryType;
    brand: brandType;
ratingsAverage: number;
}
export type brandType={
    _id: string;
    name: string;
    image: string;
    slug: string;
  };

export type categoryType={
    _id: string;
    name: string;
    image: string;
    slug: string;
  };

