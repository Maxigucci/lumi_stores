import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {NavLink} from "react-router-dom";
import {cn} from "@/lib/utils";
import { IconChevronDown } from "@tabler/icons-react"

export default function Nav({className, variant="row"}:{className?:string, variant?:"row"|"column"}){
  return (
    <NavigationMenu className={className}>
      <NavigationMenuList className={cn("flex", (variant==="column")?"flex-col gap-m":"gap-[1.75em]", className)}>
        <NavigationMenuItem >
          <NavLink to="/french-perfumes" >Home</NavLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          {(variant==="row")?(
            <>
            <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
            <NavigationMenuContent >
              <NavigationMenuLink>French Perfumes</NavigationMenuLink>
              <NavigationMenuLink>Arabic Perfumes</NavigationMenuLink>
              <NavigationMenuLink>Unboxed Perfumes</NavigationMenuLink>
            </NavigationMenuContent>
            </>
          ):(
            <>
              <Collapsible>
                <CollapsibleTrigger render={<button className="w-full group">Categories
            <IconChevronDown className="ml-auto inline group-data-[panel-open]:rotate-180 transition-transform duration-300" /></button>} />
                <CollapsibleContent className={cn("text-sm text-muted-foreground gap-s mt-s", (variant==="column")?"flex flex-col items-center":"")} >
                  <NavigationMenuLink>French Perfumes</NavigationMenuLink>
                  <NavigationMenuLink>Arabic Perfumes</NavigationMenuLink>
                  <NavigationMenuLink>Unboxed Perfumes</NavigationMenuLink>
                </CollapsibleContent>
              </Collapsible>
            </>
          )}
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavLink to="/french-perfumes" >Shop</NavLink>
        </NavigationMenuItem>
        <NavigationMenuItem >
          <NavLink to="/french-perfumes" >Blog</NavLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}