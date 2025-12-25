import React from 'react'
import Left from '../pages/Left';
import Right from '../pages/Right';

export default function Deshboard() {

    return (
        <div className='grid grid-cols-[20%_75%]'>
            <Left />
            <Right />
        </div >
    )
}

