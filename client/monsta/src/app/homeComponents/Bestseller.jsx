"use client"
import React, { useState } from 'react'
import { FaHeart } from "react-icons/fa";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { PiGreaterThan } from "react-icons/pi";
import { PiLessThan } from "react-icons/pi";
import axios from 'axios';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import { fetchCart } from '../slice/cartSlice';

export default function Bestseller({ bestSellerDetail, productBestSelling, productImagePath, setProductBestSelling }) {

    let settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 2,
        autoplaySpeed: 3000,
    };

    return (
        <>

            <div className='max-w-[1320px] mx-auto'>
                <div className='flex items-center'>
                    <h1 className='text-2xl font-semibold my-7'>Bestselling Products</h1>
                    <div className='border-1 border-gray-300 w-[100%]'></div>
                    <PiLessThan className='text-3xl text-gray-500' /><PiGreaterThan className='text-3xl text-gray-500' />
                </div>

                <div>
                    <Slider {...settings}>
                        {
                            bestSellerDetail && Array.isArray(bestSellerDetail) && bestSellerDetail.length > 0 ? (
                                bestSellerDetail.map((items, index) => {
                                    return (
                                        <BestsellerProductItem
                                            key={index}
                                            items={items}
                                            productImagePath={productImagePath}
                                        />
                                    )
                                })
                            ) : (
                                <div className="text-center py-10">
                                    <p className="text-gray-500">No bestselling products available</p>
                                </div>
                            )
                        }
                    </Slider>
                </div>
            </div>

        </>
    )
}

function BestsellerProductItem({ items, productImagePath }) {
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
                        toast.success("Product Add To Cart");
                        dispatch(fetchCart())
                    }
                    else {
                        toast.error("Product Already In Add To Cart");
                    }
                })
        }
        else {
            toast.error("Please Login First");
        }
    }

    return (
        <div className='bg-white rounded shadow-md text-center my-3'>
            <ToastContainer />
            <Link href={`/discription/${items.slug}`}>
                <div>
                    <figure className='w-full h-auto'>
                        <img src={productImagePath + items.productImage} alt={items.productName} className='w-full h-50' />
                    </figure>
                </div>
            </Link>

            <div className='p-4'>
                <p className='text-sm text-gray-600 pb-2'>{items.productName}</p>
                <h4 className='font-serif font-semibold pb-2'></h4>

                <hr className='border-gray-300' />

                <div className='flex justify-center items-center gap-2 py-2'>
                    <p className='text-sm line-through text-gray-400'>Rs.{items.productSellPrice}</p>
                    <span className='text-[#c09578] font-semibold'>Rs.{items.productActualPrice}</span>
                </div>

                <div className='flex justify-center items-center gap-2 py-3'>
                    <button className='bg-gray-100 p-2'>
                        <FaHeart className='text-xl text-gray-500 cursor-pointer hover:text-red-500' />
                    </button>
                    <button className='bg-gray-100 p-2 text-sm' onClick={addToCart}>Add To Cart</button>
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
        </div>
    )
}


