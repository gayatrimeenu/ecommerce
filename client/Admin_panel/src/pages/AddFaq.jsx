import React from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'

export default function AddFaq() {
    return (
        <div>
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-slate-400 w-[100%] mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Faq</h1>
                        </div>
                        <div className='m-2' >
                            <form action="">

                                <label className='font-semibold'>Question</label><br />
                                <input type='text' placeholder='Question' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'></input>

                                <label className='font-semibold'>Answer</label><br />
                                <textarea className='w-[100%] p-2 rounded border-1 border-slate-400 h-[100px] mb-4' placeholder='Answer'></textarea>

                                <label className='font-semibold'>Order</label><br />
                                <input type='text' placeholder='Order' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-15'></input>

                                <button className='font-bold text-white bg-blue-600 p-2 rounded'>Add Faq</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
