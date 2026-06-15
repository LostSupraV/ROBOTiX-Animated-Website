import { useGSAP } from '@gsap/react'
import { useNavStore } from './data'
import React, { useRef } from 'react'

const Person = ({src, idx, name, post, start}) => {
    const {_, setVal} = useNavStore();
    
    return (
        <div className='hover:scale-105 duration-500 ease-in-out flex flex-wrap h-40 border-2 border-violet-200 w-100 mb-10 items-center justify-around rounded-2xl cursor-pointer' onMouseEnter={()=>{setVal(idx+start)}} onMouseLeave={()=>{setVal(0)}}>
        <div className='size-20 overflow-hidden rounded-[50%] flex items-center justify-center'>
            <img src={src} alt={`Leader${idx}`} className='h-full w-full object-cover object-center'/>
            {/* <img src="/img/robotix.png" alt="robotix" className='size-[80%] object-cover object-center'/> */}
        </div>
        <div>
            <h1 className='text-violet-200 font-general text-bold text-2xl'>{name}</h1>
            <p className='text-violet-200'>{post}</p>
        </div>
        </div>
    )
}

export default Person
