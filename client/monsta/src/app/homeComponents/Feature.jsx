'use client'
import axios from 'axios';
import Link from 'next/link';
import React, { useState } from 'react'
import { FaHeart } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart } from '../slice/cartSlice';


export default function Feature({ productDetail, productImagePath, setProductType, productType }) {
    return (
        <>
            <div className=' max-w-[1320] mx-auto text-center my-10'>
                <button className={`border-1 border-[#c09578] text-[#c09578] px-8 py-3 font-semibold text-xl font-serif ${productType == 1 ? 'bg-[#c09578] text-white ' : ''} `} onClick={() => setProductType(1)}>Featured</button>
                <button className={`border-1 border-[#c09578] text-[#c09578] px-8 py-3 font-semibold text-xl font-serif ${productType == 2 ? 'bg-[#c09578] text-white' : ''}`} onClick={() => setProductType(2)}>NewArrival</button>
                <button className={`border-1 border-[#c09578] text-[#c09578] px-8 py-3 font-semibold text-xl font-serif ${productType == 3 ? 'bg-[#c09578] text-white' : ''}`} onClick={() => setProductType(3)}>Onsale</button>
            </div>


            <div className='grid grid-cols-4 gap-5 my-5 mx-10'>
                {
                    productDetail && Array.isArray(productDetail) && productDetail.length > 0 ? (
                        productDetail.map((items, index) => {
                            return (
                                <ProductItems
                                    key={index}
                                    items={items}
                                    productImagePath={productImagePath}
                                />
                            )
                        })
                    ) : (
                        <div className="col-span-4 text-center py-10">
                            <p className="text-gray-500">No products available</p>
                        </div>
                    )
                }
            </div>
        </>
    )
}

function ProductItems({ items, productImagePath }) {
    let token = useSelector((store) => store.login.token)
    let [color, setColor] = useState(items.productColor[0]._id);
    let dispatch = useDispatch()

    let user = useSelector((store) => store.login.user)
    let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;
    let addToCart = () => {
        if (user) {
            let obj = {
                id: items._id,
                title: items.productName,
                image: items.productImage,
                price: items.productSellPrice,
                qty: 1,
                color
            }

            axios.post(`${apiBaseUrl}cart/add-to-cart`,
                obj,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                .then((res) => {
                    if (res.data.status) {
                        dispatch(fetchCart())
                    }
                    else {
                        alert(res.data.msg)
                    }
                })
        }
        else {
            alert("Please Login")
        }
    }

    return (
        <div className='bg-white rounded shadow-md text-center my-3 '>
            <Link href={`/discription/${items.slug}`}>
                <div>
                    <figure className='w-full h-auto'>
                        <img src={productImagePath + items.productImage} alt='' className='w-full h-50' />
                    </figure>
                </div>
            </Link>
            <div className='text-center my-3'>
                <h3 className='text-lg font-semibold'>{items.productName}</h3>
                <div className='flex justify-center items-center gap-2 my-2'>
                    <p className='text-sm font-bold line-through text-[#c09578]'>Rs {items.productActualPrice}/-</p>
                    <p className='text-sm text-gray-500'>Rs {items.productSellPrice}/-</p>
                </div>
            </div>


            <div className='flex justify-center items-center gap-2 py-3'>
                <button className='bg-gray-100 p-2'> <FaHeart className='text-xl text-gray-500 cursor-pointer hover:text-red-500' /></button>
                <button className='bg-[#c09578]  text-white p-2 text-sm font-semibold hover:cursor-pointer' onClick={addToCart}>Add To Cart</button>
            </div>

            <div className='flex justify-center items-center my-3'>
                {
                    <select
                        className='border border-gray-300 rounded-md p-2'
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                    >
                        {
                            items.productColor.map((colorItem, index) => (
                                <option key={index} value={colorItem._id}>
                                    {colorItem.colorName}
                                </option>
                            ))
                        }
                    </select>
                }
            </div>
        </div>
    )
}

