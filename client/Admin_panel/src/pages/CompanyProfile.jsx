import React, { useEffect } from 'react'
import { FaImage } from "react-icons/fa";
import { useState } from 'react';
import axios from 'axios';


export default function CompanyProfile() {

    let [form, setForm] = useState({ name: '', email: '', phone: '', address: '', googleMapUrl: '' });
    let [company, setCompany] = useState(null);
    let pImage = "https://www.shutterstock.com/image-illustration/no-thumbnail-image-placeholder-forums-260nw-1401095468.jpg"
    let [preview, setPreview] = useState(pImage)
    let apiBaseUrl = import.meta.env.VITE_APIBASEURL;

    // Fetch company profile on mount
    let handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    let handleSubmit = (e) => {
        e.preventDefault();
        let res = axios.post(`${apiBaseUrl}auth/insert-profile`);
        if (res.data.status === 1)
            setCompany(res.data.company);

        // Optionally reset form or show success message
    };

    useEffect(() => {
        axios.get(`${apiBaseUrl}auth/view-profile`)
            .then(res => {
                if (res.data.status === 1)
                    setCompany(res.data.company);
            });
    }, []);

    return (
        <>
            <section className='max-w-full shadow-xl border-1 border-gray-200 bg-white rounded-lg  mt-12'>
                <div className='w-full p-5'>
                    <form action="" onSubmit={handleSubmit}>
                        <div className='grid grid-cols-[35%_auto] gap-5'>
                            <div className=''>
                                <label htmlFor="" className='text-base font-semibold'>Proflie Image</label>
                                <div className='flex items-center justify-center h-[243px] w-full bg-gray-100 border-2 border-dashed border-gray-300 rounded-sm'>
                                </div>
                                <input
                                    type="file"
                                    name='categoryImage'
                                    onChange={(e) => {
                                        setPreview(URL.createObjectURL(e.target.files[0]))
                                    }}
                                />
                            </div>
                            <div>
                                <label htmlFor="" className='text-[16px] font-semibold'>Name</label>
                                <input type="text" placeholder='Name' name="name" value={form.name} onChange={handleChange} id="" className='text-sm w-full border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mt-1' />

                                <label htmlFor="" className='text-[16px] font-semibold'>Email</label>
                                <input type="email" placeholder='Email' name="email" value={form.email} onChange={handleChange} id="" className='text-sm w-full border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mt-1' />

                                <label htmlFor="" className='text-[16px] font-semibold'>Mobile Number</label>
                                <input type="tel" placeholder='Mobile Number' name="phone" value={form.phone} onChange={handleChange} id="" className='text-sm w-full border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mt-1' />
                            </div>
                        </div>
                        <label htmlFor="" className='text-[16px] font-semibold'>Address</label>
                        <textarea type="text" placeholder='Address' name="address" value={form.address} onChange={handleChange} id="" className='text-sm h-24 w-full border-2 shadow-sm border-gray-300 p-2 rounded-sm mt-1 resize-none' />

                        <label htmlFor="" className='text-[16px] font-semibold'>Google Map URL</label>
                        <textarea type="text" placeholder='Google Map URL' name="googleMapUrl" value={form.googleMapUrl} onChange={handleChange} id="" className='text-sm h-24 w-full border-2 shadow-sm border-gray-300 p-2 rounded-sm mt-1 resize-none' />

                        <iframe
                            src="https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Map"
                        ></iframe>

                        <button onClick={handleSubmit} type='submit' className='focus:outline-none my-8 text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 cursor-pointer'>Update Your Profile</button>
                    </form>

                    {
                        company && (
                            <div className='mt-8'>
                                <h2 className='text-xl font-semibold'>Company Profile</h2>
                                <p><strong>Name:</strong> {company.name}</p>
                                <p><strong>Email:</strong> {company.email}</p>
                                <p><strong>Phone:</strong> {company.phone}</p>
                                <p><strong>Address:</strong> {company.address}</p>
                                <p><strong>Google Map URL:</strong> {company.googleMapUrl}</p>
                            </div>
                        )
                    }
                </div>
            </section>
        </>
    )
}