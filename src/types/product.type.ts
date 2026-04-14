 export interface productType {
  _id: string,
  title: string,
  imageCover: string,
  description: string,
  price: number,
  images: string[],
  ratingsAverage: number,
  priceAfterDiscount: number,

  category: categoryType,
  brand: brandType,
}

 export interface categoryType {
  _id: string,
  slug: string,
  name: string,
  image: string,

}

 export interface brandType {
  _id: string,
  slug: string,
  name: string,
  image: string,

}
