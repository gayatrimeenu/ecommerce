'use client'
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { CiSearch } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoIosArrowDown } from "react-icons/io";
import { IoMdClose } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { logOut } from '../slice/userSlice';
import { fetchCart } from '../slice/cartSlice';


export default function Header() {

    let user = useSelector((store) => store.login.user)
    let cart = useSelector((store) => store.cart.cart)

    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchCart())
    }, [])

    console.log(cart)
    console.log(user)

    let [isOpen, setOpen] = useState(false)
    let toggleOffcanvas = () => {
        setOpen(!isOpen);
    };

    return (
        <>
            <div className='max-w-[1320px] mx-auto'>
                {/* login */}
                <div className='flex justify-between items-center text-sm py-4'>
                    <h4 className=''>Contact us 24/7 : +91-9781234560 / furniture@gmail.com</h4>
                    {
                        user ?
                            <button onClick={() => {
                                dispatch(logOut())
                            }}>Logout</button>
                            :

                            <Link href={"/myAccount"}>Login / Register</Link>
                    }
                </div>
                <hr className='border-gray-300' />

                {/* logo */}
                <div className='flex justify-between items-center py-4'>
                    <div>
                        <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/company-profile/logo/cccfbdab-3bec-439f-88b9-5694698cd302-1670132652.png" className='w-[150px]' />
                    </div>


                    <div>
                        {/* Trigger Button */}
                        <div className='flex items-center gap-4'>
                            <div className='border-1 border-gray-400 p-2 flex justify-between items-center rounded'>
                                <input type="text" placeholder='Search product...' className='outline-0' />
                                <CiSearch />
                            </div>
                            <div className=' border-1 border-gray-400 p-2 rounded'>
                                <button>
                                    <FaHeart />
                                </button>
                            </div>
                            <div onClick={toggleOffcanvas} className='border-1 border-gray-400 px-4 py-2 flex justify-between items-center gap-2 rounded relative '>
                                <div className='absolute top-[24%] left-[-7%] bg-[#c09578] w-[18px] h-[18px] flex justify-center items-center rounded-full p-1 text-sm text-white'>
                                    {
                                        cart && cart.length > 0 ? cart.length : 0

                                    }

                                </div>
                                <div>
                                    <FaCartShopping />
                                </div>
                                <p className='font-semibold text-sm'>{`Rs. ${cart.reduce((total, item) => total + item.price * item.qty, 0).toFixed(2)}`}</p>
                                <IoIosArrowDown />
                            </div>

                        </div>

                        {/* Cart Offcanvas */}
                        {isOpen && (
                            <div className="w-[22%] h-[100%] bg-white z-10 absolute top-0 right-0 tras">
                                <div className="flex justify-between p-4 text-2xl font-semibold">
                                    <h1>Cart</h1>
                                    <div onClick={toggleOffcanvas}>
                                        <IoMdClose />
                                    </div>
                                </div>
                                <img src="https://wscubetech.co/Assignments/furniture/public/frontend/img/icon/my-Order.jpg" alt="Cart" />
                            </div>
                        )}
                    </div>
                </div>
                <hr className='border-gray-300' />

                {/* nav */}
                <nav>
                    <ul className='flex justify-center items-center gap-10 text-sm py-5 font-semibold font-sans'>

                        <li><Link href={"/"} className='text-[#c09578]'>HOME</Link></li>

                        <li className="relative group">
                            <Link href='' className='flex items-center gap-1 '>LIVING
                                <IoIosArrowDown />
                            </Link>

                            <div className='absolute hidden group-hover:block bg-white shadow-lg p-4 z-10 w-[580px]'>
                                <ul className='flex justify-between gap-10'>
                                    <ul className='text-gray-500 text-sm leading-8'>
                                        <li className='text-black'>TABLES</li>
                                        <li className='hover:text-[#c09578]'><Link href={'/product'}>Side and End Tables</Link></li>
                                        <li className='hover:text-[#c09578]'>Nest Table</li>
                                        <li className='hover:text-[#c09578]'>Console Table</li>
                                        <li className='hover:text-[#c09578]'>Coffee Table Sets</li>
                                        <li className='hover:text-[#c09578]'>Coffee Tables</li>
                                    </ul>

                                    <ul className='text-gray-500 text-sm leading-8'>
                                        <li className='text-black'>LIVING STOREGE  </li>
                                        <li className='hover:text-[#c09578]'>Prayer Units</li>
                                        <li className='hover:text-[#c09578]'>Display Unit</li>
                                        <li className='hover:text-[#c09578]'>Shoe Racks</li>
                                        <li className='hover:text-[#c09578]'>Chest Of Drawers</li>
                                        <li className='hover:text-[#c09578]'>Cabinets and Sideboard</li>
                                        <li className='hover:text-[#c09578]'>Bookshelves</li>
                                        <li className='hover:text-[#c09578]'>Tv Units</li>
                                    </ul>

                                    <ul className='text-gray-500 text-sm leading-8'>
                                        <li className='text-black'>MIRRORS </li>
                                        <li className='hover:text-[#c09578]'>Wodden Mirrors</li>
                                    </ul>

                                </ul>
                            </div>
                        </li>

                        <li className="relative group">
                            <a className='flex items-center gap-1'> SOFA
                                <IoIosArrowDown /></a>
                            <div className='absolute hidden group-hover:block bg-white shadow-lg p-4 z-10 w-[600px] py-5'>
                                <ul className='flex justify-between'>

                                    <ul className='text-gray-500 text-sm leading-8 pe-15'>
                                        <li className='text-black'>SOFA CUM BED  </li>
                                        <li className='hover:text-[#c09578]'>Wooden Sofa Cum Bed</li>
                                    </ul>

                                    <ul className='text-gray-500 text-sm leading-8 pe-15'>
                                        <li className='text-black'>SOFA SETS</li>
                                        <li className='hover:text-[#c09578]'>L Shape Sofa</li>
                                        <li className='hover:text-[#c09578]'>1 Seater Sofa</li>
                                        <li className='hover:text-[#c09578]'>2 Seater Sofa</li>
                                        <li className='hover:text-[#c09578]'>3 Seater Sofa</li>
                                        <li className='hover:text-[#c09578]'>Wooden Sofa Sets</li>
                                        <li className='hover:text-[#c09578]'>Bookshelves</li>
                                        <li className='hover:text-[#c09578]'>Tv Units</li>
                                    </ul>

                                    <ul className='text-gray-500 text-sm leading-8 pe-15'>
                                        <li className='text-black'>SWING JHULA</li>
                                        <li className='hover:text-[#c09578]'>Wooden Jhula</li>
                                    </ul>

                                </ul>
                            </div>
                        </li>

                        <li className="relative group" >
                            <a className='flex items-center gap-1'>
                                PAGES
                                <IoIosArrowDown />
                            </a>
                            <div className='absolute hidden group-hover:block bg-white shadow-lg p-4 z-10 w-[200px] py-5'>
                                <ul className='text-gray-500 text-sm leading-8'>
                                    <li className='hover:text-[#c09578]'><Link href={'/about'}>About</Link></li>
                                    <li className='hover:text-[#c09578]'><Link href={'/cart'}>Cart</Link></li>
                                    <li className='hover:text-[#c09578]'><Link href={'/'}>Checkout</Link></li>
                                    <li className='hover:text-[#c09578]'><Link href={'/faq'}>Frequently Questions</Link></li>
                                </ul>
                            </div>
                        </li>

                        <li><Link href={"/contact"}>CONTACT US</Link></li>
                    </ul>
                </nav>
            </div >

        </>
    )
}
