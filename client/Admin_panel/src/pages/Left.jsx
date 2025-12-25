import React, { useState } from 'react'
import { IoIosArrowUp, IoIosPie } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { PiRadioButtonFill } from "react-icons/pi";
import { Link } from 'react-router';
import { FaMessage } from "react-icons/fa6";
import { FaDroplet } from "react-icons/fa6";
import { SiMaterialdesignicons } from "react-icons/si";
import { FaBarsStaggered } from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa";
import { FaClockRotateLeft } from "react-icons/fa6";
import { LuNotebookPen } from "react-icons/lu";
import { FaSliders } from "react-icons/fa6";
import { RiTelegram2Fill } from "react-icons/ri";
import { TbMessageUser } from "react-icons/tb";
import { FcFaq } from "react-icons/fc";
import { PiNoteDuotone } from "react-icons/pi";


export default function Left() {
    let [ShowMenu, setShowMenu] = useState(-1)

    return (
        <div>
            <div className='left bg-black p-5 h-[750px] overflow-y-scroll fixed '>
                <div className='flex justify-center mb-5 '>
                    <img src="https://www.wscubetech.com/images/wscube-tech-logo-2.svg" alt="" />
                </div>
                <div className='border-[0.5px] border-slate-400'></div>

                <div>

                    <div className='flex items-center mb-9 mt-8 gap-2'>
                        <div>
                            <IoIosPie className='text-slate-400 text-[20px]' />
                        </div>
                        <div>
                            <span className='text-white text-[18px]'>Deshboard</span>
                        </div>
                    </div>
                    <ul>
                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 1 ? -1 : 1)}>
                                    <FaUser className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>User</p>
                                </div>
                                <div>
                                    {ShowMenu == 1 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 1 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/user'}><span className='text-white text-[14px]'>View User</span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 2 ? -1 : 2)}>
                                    <FaMessage className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Enquiry</p>
                                </div>
                                <div>
                                    {ShowMenu == 2 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 2 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/contact'}><span className='text-white text-[14px]'>Contact</span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 2 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/newsletter'}><span className='text-white text-[14px]'>Newsletter</span ></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 3 ? -1 : 3)}>
                                    <FaDroplet className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Colors</p>
                                </div>
                                <div>
                                    {ShowMenu == 3 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 3 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/color'}><span className='text-white text-[14px]'>Add Color</span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 3 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewcolor'}><span className='text-white text-[14px]'>View Color</span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 4 ? -1 : 4)}>
                                    <SiMaterialdesignicons className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Materials</p>
                                </div>
                                <div>
                                    {ShowMenu == 4 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 4 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addmeterial'}><span className='text-white text-[14px]'>Add Material</span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 4 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewmeterial'}><span className='text-white text-[14px]'>View Material</span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 5 ? -1 : 5)}>
                                    <FaBarsStaggered className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Parent Category</p>
                                </div>
                                <div>
                                    {ShowMenu == 5 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 5 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addcategory'}><span className='text-white text-[14px]'>Add Category</span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 5 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewcategory'}><span className='text-white text-[14px]'>View Category</span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 6 ? -1 : 6)}>
                                    <FaBarsStaggered className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Sub Category</p>
                                </div>
                                <div>
                                    {ShowMenu == 6 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 6 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addsubcategory'}><span className='text-white text-[14px]'> Add Sub Category</span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 6 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewsubcategory'}><span className='text-white text-[14px]'>View Sub Category</span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 7 ? -1 : 7)}>
                                    <FaBarsStaggered className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Sub Sub Category</p>
                                </div>
                                <div>
                                    {ShowMenu == 7 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 7 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addsubsubcategory'}><span className='text-white text-[14px]'> Add Sub Sub Category</span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 7 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewsubsubcategory'}><span className='text-white text-[14px]'>View Sub Sub Category</span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 8 ? -1 : 8)}>
                                    <FaShoppingBag className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Products</p>
                                </div>
                                <div>
                                    {ShowMenu == 8 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 8 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addproduct'}><span className='text-white text-[14px]'>Add Product </span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 8 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewproduct'}><span className='text-white text-[14px]'>View Product </span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 9 ? -1 : 9)}>
                                    <FaClockRotateLeft className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Why Choose Us</p>
                                </div>
                                <div>
                                    {ShowMenu == 9 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 9 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addwhy'}><span className='text-white text-[14px]'>Add Why Choose Us </span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 9 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewwhy'}><span className='text-white text-[14px]'>View Why Choose Us </span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 10 ? -1 : 10)}>
                                    <LuNotebookPen className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Orders</p>
                                </div>
                                <div>
                                    {ShowMenu == 10 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 10 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/order'}><span className='text-white text-[14px]'>Orders </span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 11 ? -1 : 11)}>
                                    <FaSliders className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Sliders</p>
                                </div>
                                <div>
                                    {ShowMenu == 11 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 11 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addslider'}><span className='text-white text-[14px]'>Add Slider</span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 11 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewslider'}><span className='text-white text-[14px]'>View Slider</span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 12 ? -1 : 12)}>
                                    <RiTelegram2Fill className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Country</p>
                                </div>
                                <div>
                                    {ShowMenu == 12 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 12 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addcountry'}><span className='text-white text-[14px]'>Add Country</span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 12 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewcountry'}><span className='text-white text-[14px]'>View Country</span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 13 ? -1 : 13)}>
                                    <TbMessageUser className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Testimonials</p>
                                </div>
                                <div>
                                    {ShowMenu == 13 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 13 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addtestimonial'}><span className='text-white text-[14px]'>Add Testimonials </span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 13 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewtestimonial'}><span className='text-white text-[14px]'>View Testimonials</span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 14 ? -1 : 14)}>
                                    <FcFaq className='text-[20px]' />
                                    <p className='text-white text-[18px]'>Faqs</p>
                                </div>
                                <div>
                                    {ShowMenu == 14 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>

                            <div>
                                <ul>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 14 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/addfaq'}><span className='text-white text-[14px]'>Add Faqs </span></Link>
                                    </li>

                                    <li className={`flex items-center gap-3 ${ShowMenu == 14 ? '' : 'hidden'} hover:bg-slate-700 w-full rounded p-1`}>
                                        <PiRadioButtonFill className='text-white' />
                                        <Link to={'/viewfaq'}><span className='text-white text-[14px]'>View Faqs </span></Link>
                                    </li>

                                </ul>
                            </div>
                        </li>

                        <li>
                            <button className={`w-[100%] flex items-center justify-between mb-2 hover:bg-slate-700 rounded p-1`} >
                                <div className='flex gap-3 items-center w-[100%]' onClick={() => setShowMenu(ShowMenu == 15 ? -1 : 15)}>
                                    <PiNoteDuotone className='text-[20px] text-slate-400' />
                                    <p className='text-white text-[18px]'>Terms & Conditions</p>
                                </div>
                                <div>
                                    {ShowMenu == 15 ? <IoIosArrowUp className='text-slate-400' /> : <IoIosArrowDown className='text-slate-400' />}
                                </div>
                            </button>
                        </li>

                    </ul>
                </div>


            </div>
        </div >
    )
}
