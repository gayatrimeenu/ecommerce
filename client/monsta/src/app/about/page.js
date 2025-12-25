'use client'
import React from 'react'
import { LiaGreaterThanSolid } from "react-icons/lia";

export default function About() {
    return (
        <>
            <div className='max-w-[1320px] mx-auto'>
                <hr className='text-gray-700' />
                <div className='my-5'>
                    <h1 className='text-center text-4xl py-3 font-serif'>About</h1>
                    <div>
                        <ul className='flex justify-center items-center gap-2'>
                            <li>Home</li>
                            <LiaGreaterThanSolid />
                            <li className='text-[#c09578]'>About</li>
                        </ul>
                    </div>
                </div>
                <hr className='text-gray-700' />

                <div>
                    <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/983cc349-1718-4290-b7cd-c8eb20459536-1671213069.jpg' className='w-full' />
                </div>

                <div>
                    <h1 className='text-2xl text-center py-5 font-semibold'>Welcome to Monsta!</h1>
                    <p className='text-center text-sm'>Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi. Nam liber tempor cum soluta nobis eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum. Typi non habent claritatem insitam, est usus legentis in iis qui facit eorum claritatem.</p>
                    <p className='text-center text-[#c09578] py-5'>“There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.”</p>
                </div>
                <div className='text-center'>
                    <h1 className='text-3xl'>Why chose us?</h1>
                    <div className='grid grid-cols-3 justify-between items-center gap-7 my-7'>
                        <div>
                            <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/why_choose_us/c65c4789-c1eb-4cfc-9961-3ab025317e08-1670161041.jpg' className='mx-auto' />
                            <h1 className='font-semibold py-2'>Creative Design</h1>
                            <p>Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim</p>
                        </div>

                        <div>
                            <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/why_choose_us/89df96b6-b70d-463b-affb-58a74d49ed6b-1670161065.jpg' className='mx-auto' />
                            <h1 className='font-semibold py-2'>100% Money Back Guarantee</h1>
                            <p>Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim</p>
                        </div>

                        <div>
                            <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/why_choose_us/eb6a7519-f0f9-469f-af25-4ba0536060fd-1670161090.jpg' className='mx-auto' />
                            <h1 className='font-semibold py-2'>Online Support 24/7</h1>
                            <p>Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim</p>
                        </div>

                        <div>
                            <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/dbfbc372-1550-40ef-a372-19566e1776b2-1671213170.jpg'/>
                            <h1 className='font-semibold py-2'>What Do We Do?</h1>
                            <p>Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.</p>
                        </div>

                        <div>
                            <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/0eb1dffc-23c4-4a66-bb02-f5028e3658d3-1671213170.jpg'/>
                            <h1 className='font-semibold py-2'>Our Mission</h1>
                            <p>Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.</p>
                        </div>

                        <div>
                            <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/028a3c98-0fb9-4fc0-8e7c-0076d254de41-1671213170.jpg'/>
                            <h1 className='font-semibold py-2'>History Of Us</h1>
                            <p>Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas humanitatis per seacula quarta decima et quinta decima.</p>
                        </div>
                    </div>

                </div>

            </div>
        </>
    )
}
