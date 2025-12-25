import React from 'react'
import RightTop from '../common/RightTop'
import Left from './Left'
import Content from './Content'

export default function User() {
    return (
        <div>
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <Content />
                </div>
            </div>
        </div>
    )
}
