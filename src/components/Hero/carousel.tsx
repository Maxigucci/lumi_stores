import React, { useEffect, useState } from "react"
import { cn, isDark } from "@/lib/utils";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import slide1Img from "@/assets/imgs/arabic_perfumes.webp";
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
  
export function Slide({img, Content}: slideObj){
  return (
    <div className={`${isDark()? "light": "light"} bg-cover bg-center min-w-full h-full embla__slide flex items-center justify-center`} style={{ backgroundImage: `url(${img})` }}>
      {Content && <Content />}
    </div>
  )
}  

export function EmblaCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({stopOnInteraction: false})]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  {/*
  const scrollPrev = () => emblaApi?.scrollPrev()
  const scrollNext = () => emblaApi?.scrollNext() */}

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.plugins().autoplay?.play();
    emblaApi.on('select', () => setSelectedIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi])

  return (
    <div className={cn("embla relative", "w-full h-[50%] md:h-[80%] lg:h-[90%]")}>
      <div className="embla__viewport h-full" ref={emblaRef}>
        <div className="embla__container h-full">
          {slides.map((slide, i)=>(
            <Slide key={i} img={slide.img} Content={slide.Content}/>
          ))}
        </div>
      </div>
      <div className="absolute bottom-m md:bottom-l left-1/2 -translate-x-1/2 flex gap-[0.75em]">
        {slides.map((_,i) => (
          <button className={cn("w-6 h-1 rounded-full", i === selectedIndex ? "bg-muted-foreground": "bg-muted")} ></button>
          
        ))}
      </div>
    </div>
  )
}