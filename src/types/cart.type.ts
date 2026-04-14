import { productType } from "./product.type"

 export interface cartResType {
    status: string,
    numOfCartItems: number,
    message: string,
    cartId: string,

    data: {
        totalCartPrice:number,
        products: cartProductType[],

    }

}

 export interface cartProductType{
    count:number,
    product :productType,
    price:number,
}