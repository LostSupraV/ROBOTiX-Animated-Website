import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const AnimatedTitle = ({style, color, content}) => {
    const titleRef = useRef(null);
    useGSAP(() => {
        gsap.from(titleRef.current, {
            x: 100,
            y: 100,
            opacity: 0,
            ease: "power1.inOut",
            scrollTrigger: {
                trigger: titleRef.current,
                start: "top 80%",
                end: "bottom",
                // markers: true,
                toggleActions: "play none none reverse"
            }
        })
    }
    )
    return (
        <div className='overflow-hidden'>
            <h1 className={`${style} ${color} font-bold text-center mb-10 special-font overflow-hidden`} ref={titleRef}>{content}</h1>
        </div>
    )
}

export default AnimatedTitle
