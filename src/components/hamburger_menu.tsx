import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import CartIconBox from "@/components/cart/cart_icon_box";
import Nav from "@/components/nav";
import { IconBrandInstagram } from "@tabler/icons-react";
import {IconMenu2} from "@/components/icons";

export default function HamburgerMenu(){
  return (
    <div className="inline-flex items-center md:hidden">
      <Sheet>
        <SheetTrigger><IconMenu2 strokeWidth={1.25} className="h-l w-l text-foreground" /></SheetTrigger>
        <SheetContent>
          <SheetHeader><CartIconBox className="bg-accent text-foreground flex p-1 w-fit"/></SheetHeader>
          <div className="w-full">
            <Nav variant="column" className="mb-s w-full items-start divide-y-2 border-y-2 [&>*]:p-m [&>*]:w-full" collapseCenter={false}/>
            <div className="flex justify-center"><a href="https://www.instagram.com/lumistores.ng?igsh=MWMzc3g5a3VxNW50eA=="><IconBrandInstagram className="h-10 w-10"/></a></div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}