import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { NavLink } from "react-router-dom";
import CartIconBox from "@/components/cart/cart_icon_box";
import HamburgerMenu from "@/components/hamburger_menu";
import { cn, isDark } from "@/lib/utils";

//
const logoBlack = "/imgs/lumi_logo(black).png";
const logoWhite = "/imgs/lumi_logo(white).png"

export default function Header() {
  return (
    <header className= {cn(isDark() ? "light": "dark", " text-small bg-background flex items-center justify-between px-s py-xs relative")}>
      <div className="flex gap-2 items-center" >
        <HamburgerMenu />
        <img src={isDark() ? logoBlack: logoWhite} alt="lumi_logo" className="logo"/>
      </div>
      <NavigationMenu className="hidden md:flex text-foreground absolute left-1/2 -translate-x-1/2">
        <NavigationMenuList className="flex gap-[1.75em]">
          <NavigationMenuItem >
            <NavLink to="/french-perfumes" >Home</NavLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
            <NavigationMenuContent >
              <NavigationMenuLink className="text-small">French Perfumes</NavigationMenuLink>
              <NavigationMenuLink>Arabic Perfumes</NavigationMenuLink>
              <NavigationMenuLink>Unboxed Perfumes</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavLink to="/french-perfumes" >Shop</NavLink>
          </NavigationMenuItem>
          <NavigationMenuItem >
            <NavLink to="/french-perfumes" >Blog</NavLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <CartIconBox className="bg-accent text-foreground flex p-1"/>
    </header>
  )
}