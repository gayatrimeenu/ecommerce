import React, { useContext, useEffect, useState } from 'react'
import { FaBars } from "react-icons/fa";
import { Link, useNavigate } from 'react-router';
import { loginContext } from '../Context/MainContext';
import { FaUserCircle } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa";

export default function RightTop() {

    let [isVisible, setIsVisible] = useState(false);
    let { adminID, setAdminID } = useContext(loginContext)
    let navigate = useNavigate()

    let toggleVisibility = () => {
        setIsVisible(!isVisible);
    };


    useEffect(() => {
        if (adminID == '') {
            navigate('/')
        }
    }, [adminID])
    return (


        <div>
            <div className='flex justify-between mb-3 items-center p-2 relative'>
                <div className='flex items-center gap-4'>
                    <div className='text-2xl text-slate-400'><FaBars /></div>
                    <h2 className='text-2xl text-slate-500 font-semibold'>Dashboard</h2>
                </div>

                <figure>
                    <img src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt=""
                        className='w-[50px] rounded-full' onClick={toggleVisibility} />

                    {isVisible && <div className='absolute right-0 bg-white border-1 border-gray-400 top-18 p-1' >
                        <ul>
                            <Link to={'/profile'}><li className=' border-b border-b-stone-500 flex items-center gap-2 font-semibold mb-2 cursor-pointer'><FaUserCircle />Profile</li></Link>

                            <Link to={'/company-profile'}><li className=' border-b border-b-stone-500 flex items-center gap-2 font-semibold mb-2 cursor-pointer '><FaBuilding />Company Profile</li></Link>

                            <li onClick={() => setAdminID('')} className=' flex items-center gap-2 font-semibold cursor-pointer'><FaLock />Log out</li>
                        </ul>

                    </div>}
                </figure>
            </div>
            <hr className='border-[1px] border-[#ccc]' />

            <div className='font-semibold text-gray-900 mt-2 mb-2 '>
                Home / Dashboard
            </div>
            <hr className='border-[1px] border-[#ccc]' />
        </div>
    )
}
