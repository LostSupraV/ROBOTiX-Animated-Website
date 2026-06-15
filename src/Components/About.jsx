import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react'
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Tile from './Tile';
import dataset from '../data/data';
import AnimatedTitle from './AnimatedTitle';
import { useNavStore } from './data';
gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const {_, setVal} = useNavStore();

    const imgRef = useRef();
    useGSAP(() => {
      gsap.to(imgRef.current, {
        height:"100vh",
        width:"100vw",
        borderRadius:"0 0 0 0",
        scrollTrigger:{
            trigger:"#holder",
            scrub:true,
            // markers:true,
            start:"center center",
            pin:true,
            end:"+=800",
            pinSpacing:true,
        }
      })
    }
    )
    return (
        <div className='pt-20 w-full bg-blue-75' onMouseEnter={()=>{setVal(2)}} onMouseLeave={()=>{setVal(0)}}>
            <AnimatedTitle content="About Robotix" style="about-heading"/>
            <div id='holder' className='flex items-center justify-center' onMouseEnter={()=>{setVal(3)}} onMouseLeave={()=>{setVal(0)}}>
                <div className='overflow-hidden w-80 h-100' ref={imgRef}>
                    <img src="/img/image.png" alt="" className='size-full object-center object-cover rounded-xl' />
                </div>
            </div>
            <div className='flex w-[98%] sm:translate-y-[-60vh] absolute flex-wrap justify-around h-full translate-y-[-50vh]'>
                {
                    dataset.map(({content, data},idx) => (
                        <Tile key={idx} content={content} data={data}/>
                    )
                    )
                }
            </div>
            <div>
                <h1 className='translate-y-[-20vh] absolute about-heading text-center w-full font-zentry text-violet-100'>Our achievements</h1>
            </div>
        </div>
    )
}

export default About
