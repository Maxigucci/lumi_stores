import React from "react";
import slide1Img from "@/assets/imgs/arabic_perfumes.png";
import slide2Img from "@/assets/imgs/hero_slide2_img.webp";
import slide3Img from "@/assets/imgs/hero_slide3_img.webp";
import {slide1Content, slide2Content, slide3Content} from "./slides.tsx"; //These imported slides are the content that will dynamically go into the Slide component.

type reactComponent =()=> React.ReactNode;
type slideObj = {
  key?: number;
  img?: string;
  Content?: reactComponent;
}

const slides: slideObj[] = [
    {img: slide1Img, Content: slide1Content},
    {img: slide2Img, Content: slide2Content},
    {img: slide3Img, Content: slide3Content}
  ]
  
export function Slide({img}: slideObj){
  return (
    <div className="bg-cover bg-center min-w-full h-full" style={{ backgroundImage: `url(${img})` }}>
    </div>
  )
}  

export default function InfiniteCarousel({className}:{className:string}) {
  
  return (
    <div className={className}>  
      {slides.map((slide, i)=>(
        <Slide key={i} img={slide.img} Content={slide.Content}/>
      ))}
    </div>
  )
}
