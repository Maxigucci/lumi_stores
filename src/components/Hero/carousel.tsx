import React, { useEffect, useState} from "react";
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
interface HeroMainProps {
  selectedIndex: number;
  slideCount: number;
}

const slide1Img = "/imgs/hero_perfumes.webp";
const slide2Img = "/imgs/hero_slide2_img.webp";
const slide3Img = "/imgs/hero_slide3_img.webp";

const slides: slideObj[] = [
    {img: slide1Img, Content: slide1Content},
    {img: slide2Img, Content: slide2Content},
    {img: slide3Img, Content: slide3Content}
]
  
export function Slide({img}: slideObj){
  return (
    <div className={`${isDark()? "light": "light"} bg-cover bg-center min-w-full h-full embla__slide flex items-center justify-center`} style={{ backgroundImage: `url(${img})` }}>
      {/* Content && <Content /> */}
    </div>
  )
}  

export default function HeroMain({ selectedIndex, slideCount }: HeroMainProps) {
  
  const toShop=()=>{
    window.location.href="/#shop";
  }
  
  return (
    <div className="absolute inset-0 z-10 flex flex-col justify-end pointer-events-none">

      {/* Gradient overlay */}
      <div className="absolute inset-0 hero-overlay-css" />

      {/* Content */}
      <div className="relative z-10 flex flex-col pb-20 md:pb-22 px-6 md:px-14 max-w-[640px] pointer-events-auto">

        {/* Gold line */}
        <div className="h-px w-3/5 bg-[#A8843C] mb-7" />

        {/* Headline */}
        <h1 className="hero-title-css text-[#F7F3EE] font-medium leading-none tracking-tight mb-5">
          Every scent tells a story.<br />
          Find <em>yours.</em>
        </h1>

        {/* Subtitle */}
        <p className="text-sm font-light leading-relaxed text-[#F7F3EE]/60 mb-9">
          Original perfumes only — curated for those<br />
          who choose their presence deliberately.
        </p>

        {/* Actions */}
        <div className="flex items-center gap-7">
          <button
            
            className="inline-flex items-center gap-2.5 px-7 py-3 bg-[#A8843C] text-white text-[10px] font-medium tracking-[0.22em] uppercase transition-all duration-200 hover:bg-[#C4A35A] hover:gap-4 cursor-pointer"
            onClick={toShop}
          >
            Shop Now
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 pointer-events-auto">
        {Array.from({ length: slideCount }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-px transition-all duration-300",
              i === selectedIndex
                ? "w-9 bg-[#C4A35A]"
                : "w-6 bg-[#F7F3EE]/25"
            )}
          />
        ))}
      </div>

    </div>
  );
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
    <div className={cn("embla relative", "w-full h-[70vh] md:h-[80vh] lg:h-[90vh] min-h-[43vw] lg:min-h-0 max-h-[700px] mb-10.75")}>
      <div className="embla__viewport h-full" ref={emblaRef}>
        <div className="embla__container h-full">
          {slides.map((slide, i)=>(
            <Slide key={i} img={slide.img} Content={slide.Content}/>
          ))}
        </div>
      </div>
      <HeroMain selectedIndex={selectedIndex} slideCount={3} />
      {/*
      <div className="absolute bottom-m md:bottom-l left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_,i) => (
          <button className={cn("w-2 h-2 rounded-full border border-secondary", i === selectedIndex ? "bg-secondary-foreground": "bg-muted")} ></button>
          
        ))}
      </div>
      */}
    </div>
  )
}