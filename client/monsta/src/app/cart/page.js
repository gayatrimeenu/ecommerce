'use client'
import React from 'react'
import { LiaGreaterThanSolid } from "react-icons/lia";
import { useSelector } from 'react-redux';
import CartDetail from './cartDetail';
import CartSummary from './cartSummary';

export default function page() {

    let cart = useSelector((store) => store.cart.cart)
    let imagePath = useSelector((store) => store.cart.imagePath)
    // console.log(cart, imagePath)

    return (
        <div>
            <div className='max-w-[1320px] mx-auto'>
                <hr className='text-gray-700' />
                <div className='my-5'>
                    <h1 className='text-center text-4xl py-3 font-serif font-bold'>Shopping Cart</h1>
                    <div>
                        <ul className='flex justify-center items-center gap-2'>
                            <li>Home</li>
                            <LiaGreaterThanSolid />
                            <li className='text-[#c09578]'>Shopping Cart</li>
                        </ul>
                    </div>
                </div>
                <hr className='text-gray-700' />

                {cart.length === 0
                    ?
                    <div id='cartItems'>
                        <figure>
                            <img src="https://wscubetech.co/Assignments/furniture/public/frontend/img/icon/my-Order.jpg" className='mx-auto' alt="" />
                        </figure>
                    </div>
                    :
                    <>
                        <CartDetail cart={cart} imagePath={imagePath} />
                        <CartSummary cart={cart} />
                    </>

                }
            </div>
            <hr className='text-gray-500' />
        </div>

    )
}
