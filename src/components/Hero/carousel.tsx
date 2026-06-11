import React, { useEffect, useState } from "react";
import { cn, isDark } from "@/lib/utils";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {slide1Content, slide2Content, slide3Content} from "./slides.tsx"; //These imported slides are the content that will dynamically go into the Slide component.

type reactComponent =()=> React.ReactNode;
type slideObj = {
  key?: number;
  img?: string;
  Content?: reactComponent;
}

const slide1Img = "/imgs/hero_perfumes.webp";
const slide2Img = "/imgs/hero_slide2_img.webp";
const slide3Img = "/imgs/hero_slide3_img.webp";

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
    <div className={cn("embla relative", "w-full h-[60vh] md:h-[80vh] lg:h-[90vh] min-h-[43vw] lg:min-h-0 max-h-[700px] mb-10.75")}>
      <div className="embla__viewport h-full" ref={emblaRef}>
        <div className="embla__container h-full">
          {slides.map((slide, i)=>(
            <Slide key={i} img={slide.img} Content={slide.Content}/>
          ))}
        </div>
      </div>
      <div className="absolute bottom-m md:bottom-l left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_,i) => (
          <button className={cn("w-2 h-2 rounded-full border border-secondary", i === selectedIndex ? "bg-secondary-foreground": "bg-muted")} ></button>
          
        ))}
      </div>
    </div>
  )
}