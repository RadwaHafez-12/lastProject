import { categoryType } from '@/types/product.type';
import React from 'react'

export async function getAllcateogries(): Promise<categoryType []> {


    const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories")

    const final = await res.json();
    return final.data
}
