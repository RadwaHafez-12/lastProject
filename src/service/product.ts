import { productType } from '@/types/product.type';

export async function getAllProducts(): Promise<productType[] | undefined> {



    try {

        const res = await fetch("https://ecommerce.routemisr.com/api/v1/products")
        const result = await res.json()
        return result.data


    } catch (error) {
        console.log(error);


    }

}



export async function getProductId(id: string):Promise <productType | null> {

    try {
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`,{
            cache:"force-cache"
        })
        const result = await res.json()
        return result.data

    }
    catch (error) {
        console.log(error);
        return null

    }


}
