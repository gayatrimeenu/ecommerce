"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import { FaAngleRight } from "react-icons/fa";
import { Country } from '../data/Country';
import { RiArrowDropDownLine } from "react-icons/ri";
import { RiArrowDropUpLine } from "react-icons/ri";
import { useSelector } from 'react-redux';
import axios from 'axios';
import { useRazorpay } from "react-razorpay";

export default function Checkout() {
    const { Razorpay } = useRazorpay();
    let [countryBillingButton, setcountryBillingButton] = useState(0)
    let [countryBillingTitle, setcountryBillingTitle] = useState("Select Country")
    let [countryShippingButton, setcountryShippingButton] = useState(0)
    let [countryShippingTitle, setcountryShippingTitle] = useState("Select Country")
    let [checkedButton, setcheckedButton] = useState(false)

    let cart = useSelector((store) => store.cart.cart)
    // Add state for payment method
    const [paymentMethod, setPaymentMethod] = useState('online');
    // Controlled state for billing fields
    const [name, setName] = useState('');
    const [billingName, setBillingName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [billingEmail, setBillingEmail] = useState('');
    const [billingMobileNumber, setBillingMobileNumber] = useState('');
    const [billingAddress, setBillingAddress] = useState('');
    const [state, setState] = useState('');
    const [city, setCity] = useState('');


    let orderAmount = cart.reduce(
        (total, obj) => total + (obj.price * obj.qty), 0)
    let orderQty = cart.reduce(
        (total, obj) => total + obj.qty, 0)

    let token = useSelector((store) => store.login.token)
    let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL

    let orderPlace = (event) => {
        event.preventDefault()
        let orderItems = cart.map((items) => {
            return {
                title: items.title,
                price: items.price,
                qty: items.qty,
                colorName: items.color.colorName,
                image: items.image
            }
        })

        let obj = {
            paymentMethod,
            shippingAddress,
            orderItems,
            orderAmount,
            orderQty
        }

        axios.post(
            `${apiBaseUrl}order/order-save`,
            obj,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            .then((res) => res.data)
            .then((res) => {
                if (res.paymentMethod == "1") { //COD
                    //Thank you page
                    <div class="flex h-screen items-center justify-center">
                        <div>
                            <div class="flex flex-col items-center space-y-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-28 w-28 text-green-600" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor" stroke-width="1">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h1 class="text-4xl font-bold">Thank You !</h1>
                                <p>Thank you for your interest! Check your email for a link to the guide.</p>
                                <a
                                    class="inline-flex items-center rounded border border-indigo-600 bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="mr-2 h-3 w-3" fill="none" viewBox="0 0 24 24"
                                        stroke="currentColor" stroke-width="2">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                                    </svg>
                                    <span class="text-sm font-medium"> Home </span>
                                </a>
                            </div>
                        </div>
                    </div>
                }
                else {  //Online

                    const RazorpayOrderOptions = {
                        key: "rzp_test_WAft3lA6ly3OBc",
                        amount: res.ordersRes.amount, // Amount in paise
                        currency: "INR",
                        name: "WsCubeTech",
                        description: "Test Transaction",
                        order_id: res.ordersRes.id, // Generate order_id on server
                        handler: (response) => {
                            console.log(response);
                            //razorpay_payment_id: 'pay_Qofh90kAeYHp7P', razorpay_order_id: 'order_QoffF9Y9PE9rB9', razorpay_signature: '37868029ac826841d8647b0f50cb27e97b7986b5e72cf8f2f4d22db09d1dcce1'}

                        },
                        prefill: {
                            name: "John Doe",
                            email: "john.doe@example.com",
                            contact: "9999999999",
                        },
                        theme: {
                            color: "#F37254",
                        },
                    };

                    const razorpayInstance = new Razorpay(RazorpayOrderOptions);
                    razorpayInstance.open();
                    console.log(res.ordersRes)
                }
            })


    }
    return (
        <>
            <section className='max-w-full my-8' id='checkout'>
                <div className='max-w-[1320px] lg:mx-auto mx-2' id='checkout-mid'>
                    <div className='w-full text-center' id='checkout-mid-heading'>
                        <h2 className=' lg:text-4xl sm:text-4xl text-2xl font-semibold'>Checkout</h2>
                        <div className='flex items-center justify-center gap-1 lg:my-3 sm:my-3 my-2 '>

                            <Link href={'/'} className='text-sm hover:text-[#C09578]'>Home</Link>
                            <FaAngleRight className='text-[#C09578]' />
                            <Link href={'/about'} className='text-sm text-[#C09578]'> Checkout </Link >

                        </div>
                        <hr className='border-gray-200 my-5' />
                    </div>
                </div>
            </section>

            <section className='max-w-full' id='checkout-form'>
                <div className='max-w-[1320px] lg:mx-auto mx-2  my-10' >
                    <div className=''>
                        <div>
                            <div className='w-full my-5'>
                                <form onSubmit={orderPlace} action="" className='w-full grid gap-5 grid-cols-[70%_auto]'>
                                    <div>
                                        <h2 className='text-base font-semibold w-full bg-black text-white p-2 uppercase'>Billing Details</h2>
                                        <div className='grid lg:grid-cols-2 sm:grid-cols-2 gap-5'>
                                            <div>
                                                <label htmlFor="" className='text-sm cursor-pointer font-semibold hover:text-[#C09578]'>Name*</label>
                                                <input
                                                    type="text"
                                                    value={name}
                                                    onChange={e => setName(e.target.value)}
                                                    className='w-full p-1.5 border-1 border-gray-200 rounded-sm my-2'
                                                />
                                                <label htmlFor="" className='text-sm cursor-pointer font-semibold hover:text-[#C09578]'>Billing Name*</label>
                                                <input
                                                    type="text"
                                                    value={billingName}
                                                    onChange={e => setBillingName(e.target.value)}
                                                    className='w-full p-1.5 border-1 border-gray-200 rounded-sm my-2'
                                                />
                                            </div>

                                            <div>
                                                <label htmlFor="" className='text-sm cursor-pointer font-semibold hover:text-[#C09578]'>
                                                    Mobile Number*</label>
                                                <input
                                                    type="tel"
                                                    value={mobileNumber}
                                                    onChange={e => setMobileNumber(e.target.value)}
                                                    className='w-full p-1.5 border-1 border-gray-200 rounded-sm my-2'
                                                />

                                                <label htmlFor="" className='text-sm cursor-pointer font-semibold hover:text-[#C09578]'>Billing Email*</label>
                                                <input
                                                    type="email"
                                                    value={billingEmail}
                                                    onChange={e => setBillingEmail(e.target.value)}
                                                    className='w-full p-1.5 border-1 border-gray-200 rounded-sm my-2'
                                                />
                                            </div>
                                        </div>

                                        <label htmlFor="" className='text-sm cursor-pointer font-semibold hover:text-[#C09578]'>Billing Mobile Number*</label>
                                        <input
                                            type="tel"
                                            value={billingMobileNumber}
                                            onChange={e => setBillingMobileNumber(e.target.value)}
                                            className='w-full p-1.5 border-1 border-gray-200 rounded-sm my-2'
                                        />

                                        <label htmlFor="" className='text-sm cursor-pointer font-semibold hover:text-[#C09578]'>Billing Address*</label>
                                        <input
                                            type="text"
                                            value={billingAddress}
                                            onChange={e => setBillingAddress(e.target.value)}
                                            className='w-full p-1.5 border-1 border-gray-200 rounded-sm my-2'
                                        />

                                        <div className='relative mb-2' id='country'>

                                            <button type='button' className='w-full text-left p-2 border-1 border-gray-200 rounded-sm mt-2 text-gray-600 flex items-center justify-between' onClick={() => setcountryBillingButton(countryBillingButton === 1 ? 0 : 1)}>{countryBillingTitle}


                                                {
                                                    countryBillingButton == 1
                                                        ?
                                                        <RiArrowDropUpLine />
                                                        :
                                                        <RiArrowDropDownLine />
                                                }


                                            </button>
                                            <div className={`w-full border-1 h-[170px] overflow-y-scroll  border-gray-200 rounded-sm absolute top-[100%] z-99 bg-white ${countryBillingButton == 1 ? 'block' : 'hidden'}`}>
                                                <nav>
                                                    <ul>

                                                        {
                                                            Country.map((value, index) => {
                                                                let { id, title } = value
                                                                return (
                                                                    <li key={id} className=' text-base py-1 hover:bg-blue-600 hover:text-white w-full p-3 ' onClick={() => {
                                                                        setcountryBillingButton(0)
                                                                        setcountryBillingTitle(title)
                                                                    }}>
                                                                        {title}
                                                                    </li>
                                                                )
                                                            })
                                                        }

                                                    </ul>
                                                </nav>
                                            </div>
                                        </div>

                                        <div className='grid lg:grid-cols-2 lg:order-1 order-1 gap-5 my-5'>
                                            <div className='lg:order-2 order-3'>
                                                <label htmlFor="" className='text-sm cursor-pointer font-semibold hover:text-[#C09578]'>State*</label>
                                                <input
                                                    type="text"
                                                    value={state}
                                                    onChange={e => setState(e.target.value)}
                                                    className='w-full p-1.5 border-1 border-gray-200 rounded-sm my-2'
                                                />
                                            </div>

                                            <div className='lg:order-3 order-2'>
                                                <label htmlFor="" className='text-sm cursor-pointer font-semibold hover:text-[#C09578]'>City*</label>
                                                <input
                                                    type="email"
                                                    value={city}
                                                    onChange={e => setCity(e.target.value)}
                                                    className='w-full p-1.5 border-1 border-gray-200 rounded-sm my-2'
                                                />
                                            </div>
                                        </div>

                                        <label htmlFor="" className='text-sm cursor-pointer font-semibold hover:text-[#C09578]'>Order Notes</label>
                                        <textarea type="text" className='w-full p-1.5 border-1 text-sm px-3 border-gray-200 rounded-sm my-2 resize-none h-[100px]' placeholder='Notes about your order, e.g. special notes for delivery.' />

                                    </div>
                                    <div>

                                        <h2 className='text-base font-bold w-full bg-black text-white p-2 uppercase'>Your order</h2>


                                        <div className="max-w-2xl mx-auto my-2 overflow-x-auto">
                                            <table className="min-w-full border border-gray-200">
                                                <thead className="bg-gray-100">
                                                    <tr>
                                                        <th className="text-center px-6 py-3 text-gray-800 font-semibold lg:text-lg text-base  border-b border-gray-300">
                                                            Product
                                                        </th>
                                                        <th className="text-center px-6 py-3 text-gray-800 font-semibold lg:text-lg text-base  border-b border-gray-300">
                                                            Total
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody className='text-center'>
                                                    {
                                                        cart.map((items, index) => {
                                                            return (
                                                                <tr className="border-b border-gray-200">
                                                                    <td className="px-6 py-4 lg:text-base text-sm font-medium text-gray-900">
                                                                        {items.title} × {items.qty}
                                                                    </td>
                                                                    <td className="px-6 py-4 lg:text-base text-sm text-center font-semibold text-gray-900">
                                                                        Rs. {items.price * items.qty}
                                                                    </td>
                                                                </tr>
                                                            )
                                                        })
                                                    }


                                                    <tr className="border-b border-gray-200">
                                                        <td className="px-6 py-4 lg:text-base text-sm text-gray-700">Cart Subtotal</td>
                                                        <td className="px-6 py-4 lg:text-base text-sm text-center text-gray-700">Rs.
                                                            {
                                                                cart.reduce(
                                                                    (total, obj) => total + (obj.price * obj.qty), 0)
                                                            }

                                                        </td>
                                                    </tr>

                                                    <tr>
                                                        <td className="px-6 py-4 lg:text-base text-sm font-bold text-gray-900">Order Total</td>
                                                        <td className="px-6 py-4 lg:text-base text-sm text-center font-bold text-gray-900">
                                                            {
                                                                cart.reduce(
                                                                    (total, obj) => total + (obj.price * obj.qty), 0)
                                                            }
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>

                                        {/* Payment Method Radio Buttons */}
                                        <div className="my-4">
                                            <label className="block text-base font-semibold mb-2">Payment Method</label>
                                            <div className="flex items-center gap-6">
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="paymentMethod"
                                                        value="2"
                                                        checked={paymentMethod === '2'}
                                                        onChange={() => setPaymentMethod('2')}
                                                        className="accent-[#C09578]"
                                                    />
                                                    Online
                                                </label>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="paymentMethod"
                                                        value="1"
                                                        checked={paymentMethod === '1'}
                                                        onChange={() => setPaymentMethod('1')}
                                                        className="accent-[#C09578]"
                                                    />
                                                    Cash On Delivery
                                                </label>
                                            </div>
                                        </div>

                                        <button type='submit' className='my-5 bg-[#C09578] text-white font-bold p-2 rounded-sm text-base cursor-pointer hover:text-white hover:bg-black'>Placed Order</button>
                                    </div>

                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}