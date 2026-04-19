import type {Blog, ProductCategory, Product} from "@/data/database.ts";
import {blogs, categories, products} from "@/data/database.ts";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import ProductCard from "@/components/cards/product_card";
import CategoryCard from "@/components/cards/category_card";

export default function ItemsGrid({title, variant, className}: {title?: string, variant: "blog" | "category" | "product", className?:string}){
  
  let itemsArray: Blog[] | ProductCategory[] | Product[] = blogs;
  if (variant==="blog"){
    itemsArray=blogs;
  }else if (variant==="category"){
    itemsArray=categories;
  }else if (variant==="product"){
    itemsArray=products;
  }
  
  return (
    <div className={className}>
      <div className="text-xl tracking-wide font-bold underline decoration-amber-600 text-left md:text-center mb-4">{title}</div>
      <div className={(variant==="product")? "itemsGrid":"categoriesFlex"}>
      {itemsArray.map((item)=>{
        if(variant==="product"){
          return (
            <div className="w-full bg-amber-700">
            <Dialog>
              <DialogTrigger render={(props)=><ProductCard {...props} product={item as Product} />} />
              <DialogContent>
                <DialogHeader>
                  b
                </DialogHeader>
              </DialogContent>
            </Dialog>
            </div>
          )
        }else if(variant==="category"){
          return (
            <CategoryCard category={item as ProductCategory} />
          )
        }
      })}
      </div>
    </div>
  )
}