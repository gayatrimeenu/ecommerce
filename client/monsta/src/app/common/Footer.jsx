import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { FaTwitterSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io5";
import { FaTelegram } from "react-icons/fa6";
import Link from 'next/link';

export default function Footer() {
  return (
    <div className='bg-white py-10'>
      <div className='max-w-[1320px] mx-auto'>
        <ul className='flex justify-between'>
          <li>
            <h1 className='font-semibold text-xl font-serif py-5'> Contact Us</h1>
            <ul className=''>
              <li className='text-sm text-gray-600 leading-8'>Address: Claritas est etiam processus dynamicus</li>
              <li className='text-sm text-gray-600  leading-8'>Phone: 9781234560</li>
              <li className='text-sm text-gray-600  leading-8'>Email: furniture@gmail.com</li>
              <li className='text-black-300 flex gap-3 text-3xl py-2'><FaFacebook /> <IoLogoInstagram /><FaTwitterSquare /><FaLinkedin /><IoLogoYoutube /><FaTelegram /></li>
            </ul>
          </li>

          <li>
            <h1 className='font-semibold text-xl font-serif py-5'> Information</h1>
            <ul>
              <li className='text-sm text-gray-600 leading-8'>About Us</li>
              <li className='text-sm text-gray-600 leading-8'>Contact Us</li>
              <li className='text-sm text-gray-600 leading-8'>Frequently Questions</li>
            </ul>
          </li>

          <li>
            <h1 className='font-semibold text-xl font-serif py-5'>My Account</h1>
            <ul>
              <li className='text-sm text-gray-600 leading-8'><Link href={'/dashboard'}>My Dashboard</Link></li>
              <li className='text-sm text-gray-600 leading-8'>Wishlist</li>
              <li className='text-sm text-gray-600 leading-8'><Link href={'/cart'}>Cart</Link></li>
              <li className='text-sm text-gray-600 leading-8'><Link href={'/checkout'}>Checkout</Link></li>
            </ul>
          </li>

          <li>
            <h1 className='font-semibold text-xl font-serif py-5'>Top Rated Products</h1>
            <div className='my-3 flex gap-3'>
              <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg" alt="" width={100} />

              <div>
                <p className='text-sm text-gray-500'>Cabinets and Sideboard</p>
                <h1 className='font-xl font-serif'>Louise Cabinet</h1>
                <span className='text-gray-500 line-through text-sm'>Rs. 28,000</span><span className='font-semibold text-[#c09578] text-sm'> Rs. 23,000</span>
              </div>

            </div>
            <hr className='text-gray-300' />
            <div className='my-3 flex gap-3'>
              <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828302132Godfrey%20Coffee%20Table%20Set__.jpg" alt="" width={100} />

              <div>
                <p className='text-sm text-gray-500'>Cabinets and Sideboard</p>
                <h1 className='font-xl font-serif'>Louise Cabinet</h1>
                <span className='text-gray-500 line-through text-sm'>Rs. 28,000</span><span className='font-semibold text-[#c09578] text-sm'> Rs. 23,000</span>
              </div>
            </div>
          </li>
        </ul>

        <hr className='text-gray-400 my-8' />
        <nav>
          <ul className='flex justify-center items-center gap-5'>
            <li><Link href={'/'}>Home</Link></li>
            <li><Link href={'/onlinestore'}>Online Store</Link></li>
            <li><Link href={'/privacypolice'}>Privacy Policy</Link></li>
            <li><Link href={'/terms'}>Terms Of Use</Link></li>
          </ul>
        </nav>
        <hr className='text-gray-400 my-8' />

        <div className='text-center'>
          <p className='py-3 text-sm text-gray-500'>All Rights Reserved By Furniture | © 2025</p>
          <img src="https://wscubetech.co/Assignments/furniture/public/frontend/img/icon/papyel2.png" alt="" className='mx-auto' />
        </div>
      </div>
    </div >
  )
}
