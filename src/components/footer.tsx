import { useState, useEffect } from "react";
import Nav from "@/components/nav";
const logoBlack = "/imgs/lumi_logo(black).png";
const logoWhite = "/imgs/lumi_logo(white).png";
import { IconBrandInstagram } from "@tabler/icons-react";

export default function Footer({className}: {className?: string}){
  const [isAboveMd, setIsAboveMd] = useState(window.innerWidth>=768);
  useEffect(()=>{
    const handleResize =()=>setIsAboveMd(window.innerWidth>=768)
    window.addEventListener("resize",handleResize);
    return ()=>window.removeEventListener("resize", handleResize)
  },[])
  
  return (
    <div className={className}>
      <div className="flex flex-col items-center max-w-[40ch]">
        <img src={logoWhite} alt="lumi logo" className="logo mx-auto mb-l"/>
        <Nav variant={isAboveMd?"row":"column"} className="text-base mb-s"/>
        <div className="flex justify-center mb-m"><IconBrandInstagram className="h-10 w-10"/></div>
        <div className="text-muted-foreground text-center text-sm [word-spacing:0.1em]">Copyright © 2026 lumistores.ng • Designed and Developed by <a href="#">Maxigucci</a></div>
      </div>
    </div>
  )
}