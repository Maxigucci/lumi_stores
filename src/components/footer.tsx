import { useState, useEffect } from "react";
import Nav from "@/components/nav";
const logoWhite = "/imgs/lumi_logo(white).webp";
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
        <Nav variant={isAboveMd?"row":"column"} className="text-base mb-s gap-m" collapseCenter={true}/>
        <div className="flex justify-center mb-m"><a href="https://www.instagram.com/lumistores.ng?igsh=MWMzc3g5a3VxNW50eA=="><IconBrandInstagram className="h-10 w-10 cursor-pointer"/></a></div>
        <div className="text-muted-foreground text-center text-sm [word-spacing:0.1em]">Copyright © 2026 lumistores.ng • Designed and Developed by <a href="https://www.linkedin.com/in/maxwell-ezeh-ibeabuchi-a991aa24a" className="text-gold cursor-pointer">Maxigucci</a></div>
      </div>
    </div>
  )
}