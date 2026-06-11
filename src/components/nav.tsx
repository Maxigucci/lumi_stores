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
import {NavLink,Link} from "react-router-dom";
import {cn} from "@/lib/utils";
import { IconChevronDown } from "@tabler/icons-react"

export default function Nav({className, variant="row", collapseCenter}:{className?:string, variant?:"row"|"column", collapseCenter?:boolean}){
  return (
    <NavigationMenu className="w-full text-base">
      <NavigationMenuList className={cn("flex", (variant==="column")?"flex-col":"gap-[1.75em]", className)}>
        <NavigationMenuItem >
          <NavLink to="/" onClick={() => window.scrollTo(0, 0)}>Home</NavLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          {(variant==="row")?(
            <>
            <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
            <NavigationMenuContent className="flex flex-col gap-s">
              <NavigationMenuLink asChild>
                <Link to="/category/western">Western</Link>
              </NavigationMenuLink>
              <NavigationMenuLink asChild>
                <Link to="/category/oriental">Oriental</Link>
              </NavigationMenuLink>
            </NavigationMenuContent>
            </>
          ):(
            <>
              <Collapsible className={(collapseCenter)?"text-center":"text-left"}>
                <CollapsibleTrigger render={<button className="text-center">Categories
            <IconChevronDown className="ml-auto inline group-data-[panel-open]:rotate-180 transition-transform duration-300" /></button>} />
                <CollapsibleContent className={cn("text-sm text-muted-foreground gap-s mt-s", (variant==="column")?"flex flex-col items-center":"", (!collapseCenter)?"items-start":"")} >
                  <NavigationMenuLink asChild>
                    <Link to="/category/western">Western</Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link to="/category/oriental">Oriental</Link>
                  </NavigationMenuLink>
                </CollapsibleContent>
              </Collapsible>
            </>
          )}
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavLink to="/#shop" >Shop</NavLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}