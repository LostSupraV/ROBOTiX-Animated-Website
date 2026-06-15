import { useGSAP } from '@gsap/react';
import React, { useRef, useState } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from './Button';
import { useNavStore } from './data';
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const totalVideos = 3;
    const [idx, setIdx] = useState(1);
    const scrollRef = useRef(null);
    const getVideo = (idx) => `/videos/${idx}.mp4`;
    let nextIdx = (idx%totalVideos)+1;
    const {_ , setVal} = useNavStore();

    const handleMiniVdClick = () => {
      setIdx(nextIdx);
    }
    
    useGSAP(() => {
      gsap.fromTo(scrollRef.current,{
          clipPath:"polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
            borderRadius:'0 0 0 0',
      },{
          clipPath:"polygon(14% 0, 88% 0, 92% 93%, 0% 100%)",
          borderRadius: "10% 50% 40% 10%",
        scrollTrigger: {
            trigger: scrollRef.current,
            start: "top top",
            end: "+=500",
            scrub: true,
            // markers: true,
            }
      })
    }
    );

    return (
        <div className='h-dvh w-full relative z-10 overflow-x-hidden bg-blue-50' onMouseEnter={()=>{setVal(1)}} onMouseLeave={() => {
          setVal(0)
        }
        }>
            <div className='absolute w-full h-dvh  overflow-hidden
            z-30' ref={scrollRef}>
                <div className=' w-full overflow-x-hidden'>
                    <div className='overflow-hidden size-64 scale-50 absolute absolute-center z-50 cursor-pointer opacity-0 hover:opacity-100 hover:scale-75 duration-500  ease-in-out' onClick={handleMiniVdClick}>
                        <video src={getVideo(nextIdx)} id='next-video' className='origin-center z-50 size-64 scale-150 delay-250 duration-1000 object-cover hover:scale-200 ease-in-out'/>
                    </div>
                    <video src={getVideo(idx)} id='current-video' loop autoPlay muted className='absolute absolute-center z-30 h-full w-full object-center object-cover'/>
                </div>
                <h1 className='special-font z-40 text-blue-75 absolute bottom-5 right-10 hero-heading overflow-hidden'>INNOVATION</h1>
                <div className='absolute top-0 left-0 z-40 mt-20 mx-5 sm:mx-10 h-[50vh]'>
                    <h1 className='special-font z-40 hero-heading text-blue-75 overflow-hidden'>
                    ROBOT<b>I</b>X
                    </h1>
                    <p className='text-blue-75 font-robert-regular'>Pioneering the next generation of robotics</p>
                    <p className='text-blue-75 font-robert-regular'>through <b>artificial intelligence</b>, <b>cutting-edge engineering</b>, <br /> and <b>collaborative innovation</b></p>
                    <Button content="Explore Innovation"/>
                </div>
            </div>
                <h1 className='special-font text-black absolute bottom-5 right-10 hero-heading overflow-hidden'>INNOVATION</h1>
                <div id="trigg" className='absolute top-50 h-[10vh]'></div>
        </div>
    )
}

export default Hero
