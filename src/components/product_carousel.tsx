import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type {Product} from "@/data/database.ts";
import { cn } from "@/lib/utils";
import {IconChevronLeft, IconChevronRight} from "@tabler/icons-react";

export default function ProductCarousel({images}: {images: string[]}){
  const [emblaRef, emblaApi] = useEmblaCarousel();
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', () => setSelectedIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);
  
  return (
    <div className="relative">
      <div ref={emblaRef} className="overflow-hidden mb-m">
        <div className="flex">
          {images.map((src,i)=>(
            <div key={i} className="min-w-full">
              <img src={src} className="w-full aspect-square object-cover"/>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full flex justify-center gap-2">
        {images.map((_,i) => (
          <button key={i} className={cn("w-2 h-2 rounded-full border border-secondary-foreground", i === selectedIndex ? "bg-amber-600": "bg-background")} ></button>
          
        ))}
      </div>
      <button onClick={() => emblaApi?.scrollPrev()} className="bg-secondary/80 rounded-sm p-1 absolute left-2 top-1/2 -translate-y-1/2 hidden md:block">
        <IconChevronLeft />
      </button>
      <button onClick={() => emblaApi?.scrollNext()} className=" bg-secondary/80 rounded-sm p-1 absolute right-2 top-1/2 -translate-y-1/2 hidden md:block">
        <IconChevronRight />
      </button>
    </div>
  )
}