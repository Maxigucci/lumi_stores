import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {IconMenu2} from "@/components/icons";

export default function HamburgerMenu(){
  return (
    <div className="inline-flex items-center md:hidden">
      <Sheet>
        <SheetTrigger><IconMenu2 className="h-[2em] w-[2em] text-foreground" /></SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Are you absolutely sure?</SheetTitle>
            <SheetDescription>This action cannot be undone.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  )
}