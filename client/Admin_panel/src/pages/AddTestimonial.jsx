import Left from './Left'
import RightTop from '../common/RightTop'


export default function AddTestimonial() {
    return (
        <div>

            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-slate-400 w-[100%] mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Testimonial</h1>
                        </div>
                        <div className='m-2 my-5' >

                            <div className='flex justify-between itmes-center'>
                                <div className='w-[35%]'>
                                    <h1 className='font-semibold'>Choose Image</h1>
                                    <div className='h-60 border-1 border-gray-400 mt-3'>
                                        <input type="file" class="dropify" data-default-file="url_of_your_file" />
                                    </div>
                                </div>
                                <div className='w-[60%]'>
                                    <form action="">
                                        <label className='font-semibold'>Name</label><br />
                                        <input type='text' placeholder='Name' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'></input>

                                        <label className='font-semibold'>Designation</label><br />
                                        <input type='text' placeholder='Designation' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'></input>

                                        <label className='font-semibold'>Rating</label><br />
                                        <input type='text' placeholder='Rating' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'></input>

                                        <label className='font-semibold'>Order</label><br />
                                        <input type='text' placeholder='Order' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'></input>

                                        <label className='font-semibold'>Message</label><br />
                                        <textarea className='w-[100%] p-2 rounded border-1 border-slate-400 h-[100px] mb-4'></textarea>
                                    </form>
                                </div>
                            </div>
                            <button className='font-bold text-white bg-purple-600 p-2 rounded'>Add Testimonial</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
