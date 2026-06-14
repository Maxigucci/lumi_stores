import React from "react";
import Nav from "@/components/nav";
import CartIconBox from "@/components/cart/cart_icon_box";
import HamburgerMenu from "@/components/hamburger_menu";
import { cn, isDark } from "@/lib/utils";

//const logoBlack = "/imgs/lumi_logo(black).webp";
//const logoWhite = "/imgs/lumi_logo(white).webp";

export default function Header({ref,className}:{ref?:React.RefObject<HTMLElement|null>, className?:string}) {
  
  return (
    <header className= {cn(isDark() ? "light": "light", " text-base bg-secondary/95 backdrop-blur-xs flex items-center justify-between px-s py-xs  sticky top-0 w-full z-50 max-w-full",className)} ref={ref}>
      <div className="flex gap-4 items-center max-w-[50%]" >
        <HamburgerMenu />
        <span className="text-[24px] font-medium" onClick={()=>window.location.href="/"}>LUMI</span>
        {/*<img src={isDark() ? logoWhite: logoBlack} alt="lumi_logo" className="logo"/> */}
      </div>
      <Nav className="hidden md:flex absolute left-1/2 -translate-x-1/2"/>
      <CartIconBox className="bg-accent text-foreground flex p-1 cursor-pointer" />
    </header>
  )
}