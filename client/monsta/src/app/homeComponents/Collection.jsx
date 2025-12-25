import React from 'react'

export default function Collection({ categoryData, categoryStatic }) {
    return (

        <div className=' max-w-[1320] mx-auto flex justify-center items-center gap-4 my-7'>
            {
                categoryData.map((items, index) => {
                    return (
                        <div key={index} className='relative group-hover overflow-hidden'>
                            <div className='collect hover:scale-105'>
                                <div className='w-[100%] overflow-hidden'>
                                    <img src={categoryStatic + items.categoryImage} alt="" className='object-cover w-[100%]' />
                                </div>
                                <div className='absolute top-[0px] left-[0px] w-[100%] h-[100%] bg-[rgba:0,0,0,0.5] p-4'>
                                    <p className='text-sm'>{items.categoryName}</p>
                                    <h3 className='text-2xl'>{items.categoryTitle}</h3>
                                </div>
                            </div>
                        </div>
                    )
                })
            }
        </div>

    )
}
