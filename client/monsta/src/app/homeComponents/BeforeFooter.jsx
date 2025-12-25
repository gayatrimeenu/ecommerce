import React from 'react'

export default function BeforeFooter() {
    return (
        <div className='bg[#eae9e9] py-10'>
            <div className='max-w-[1320px] mx-auto my-10 text-center'>
                <div>
                    <h1 className='font-semibold py-3 text-2xl font-serif'>Our Newsletter</h1>
                    <p className='text-sm text-gray-600'>Get E-mail updates about our latest shop and special offers.</p>
                </div>
                <div>
                    <form action="" className='my-8 flex justify-center gap-2'>
                        <input type="text" placeholder='Email address...' className='border-1 border-gray-400 p-2 w-100 rounded text-sm' />
                        <button className='px-10 py-2 bg-[#c09578] border-1 border-[#c09578] text-white font-semibold rounded'>Subscribe</button>
                    </form>
                </div>
            </div>

        </div>
    )
}
