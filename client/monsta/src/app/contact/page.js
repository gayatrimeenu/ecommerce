"use client"
import React from 'react'
import { LiaGreaterThanSolid } from "react-icons/lia";
import { FaFax } from "react-icons/fa";
import { IoIosCall } from "react-icons/io";
import { CiMail } from "react-icons/ci";

export default function Contact() {
    return (
        <div>
            <div className='max-w-[1320px] mx-auto'>
                <hr className='text-gray-300' />
                <div className='my-5'>
                    <h1 className='text-center text-4xl py-3 font-serif'>Contact Us</h1>
                    <div>
                        <ul className='flex justify-center items-center gap-2'>
                            <li>Home</li>
                            <LiaGreaterThanSolid />
                            <li className='text-[#c09578]'>Contact us</li>
                        </ul>
                    </div>
                </div>


                <div className='my-10'>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3664.9551887806906!2d77.41901887116394!3d23.281077905378414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1747324889495!5m2!1sen!2sin" width="100%" height="450" loading="lazy"></iframe>
                </div>

                <div>
                    <div className='grid grid-cols-2 gap-5'>
                        <div>
                            <h1 className='py-4 text-xl'>Contact Us</h1>
                            <hr className='text-gray-700' />
                            <div>
                                <div className='flex items-center text-sm text-gray-400 gap-2 py-4'>
                                    <div><FaFax /></div>
                                    <div> Address : Claritas est etiam processus dynamicus</div>
                                </div>
                                <hr className='text-gray-700' />
                                <div className='flex items-center text-sm text-gray-400 gap-2 py-4'>
                                    <div><IoIosCall /></div>
                                    <div> 9781234560</div>
                                </div>
                                <hr className='text-gray-700' />
                                <div className='flex items-center text-sm text-gray-400 gap-2 py-4'>
                                    <div><CiMail /></div>
                                    <div>furniture@gmail.com</div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h1 className='py-4 text-xl'>Tell us your question</h1>
                            <form>
                                <label>Your Name</label><br />
                                <input type='text' placeholder='Name*' className='border-1 border-gray-400 p-2 my-2 w-[100%]' />

                                <label>Your Name</label><br />
                                <input type='text' placeholder='Name*' className='border-1 border-gray-400 p-2 my-2 w-[100%]' />

                                <label>Your Name</label><br />
                                <input type='text' placeholder='Name*' className='border-1 border-gray-400 p-2 my-2 w-[100%]' />

                                <label>Your Name</label><br />
                                <input type='text' placeholder='Name*' className='border-1 border-gray-400 p-2 my-2 w-[100%]' />

                                <label>Your Name</label><br />
                                <input type='text' placeholder='Name*' className='border-1 border-gray-400 p-2 my-2 w-[100%]' />
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}