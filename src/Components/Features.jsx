import React, { useRef } from 'react'
import Card from './Card'
import AnimatedTitle from './AnimatedTitle'
import card_data from '../data/card-data'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Features = () => {
  return (
    <div className='mt-50'>
        <div className='mb-20'>
            <p className='font-general text-2xl text-center text-violet-200'>Our Foundation</p>
            <AnimatedTitle content="Redefining Tomorrow" style="feature-heading" color="text-violet-200"/>
        </div>
        <div className="grid grid-cols-1 gap-y-10 place-items-center md:grid-cols-3">
            {
                card_data.map(({heading,para,svg},idx)=>(
                    <Card heading={heading} svg={svg} para={para} key={idx} start={5} idx={idx}/>
                ))
            }
        </div>
    </div>
  )
}

export default Features
