import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useNavStore } from "./data";
import { useRef } from "react";

const Card = ({heading,para,svg,start,idx}) => {
  const {_, setVal} = useNavStore();

  // const CardsRef = useRef(null);
  //   useGSAP(() => {
  //     gsap.from(".card", {
  //       y:100,
  //       opacity:0,
  //       stagger:0.2,
  //       ease:"power1.inOut",
  //       scrollTrigger:{
  //           trigger:parentRef.current,
  //           start:"top 80%",
  //           markers:true,
  //           toggleActions:"play none none reverse",
  //       }
  //     })
  //   }
  //   )

  return (
    <div className="card w-95 border-2 border-violet-200 rounded-2xl h-70 p-4 cursor-pointer hover:scale-105 duration-300 ease-in-out" onMouseEnter={()=>{setVal(start+idx)}}>
      <div className="bg-violet-200 rounded-2xl w-fit p-3">
        {svg}
      </div>
      <div className="mt-7 text-white">
        <h1 className=" text-2xl font-bold font-general">{heading}</h1>
        <p className="font-circular-web mt-5">{para}</p>
      </div>
    </div>
  );
};

export default Card;