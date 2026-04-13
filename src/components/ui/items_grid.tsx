import type { ReactNode } from "react";
import type {Blog, ProductCategory, Product} from "@/data/database.ts";
import {blogs, categories, products} from "@/data/database.ts";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import ProductCard from "@/components/cards/product_card";
import CategoryCard from "@/components/cards/category_card";

export default function ItemsGrid({title, variant}: {title?: string, variant: "blog" | "category" | "product"}){
  
  let itemsArray = [];
  if (variant==="blog"){
    itemsArray=blogs;
  }else if (variant==="category"){
    itemsArray=categories;
  }else if (variant==="product"){
    itemsArray=products;
  }
  
  return (
    <div className="">
      <div className="">{title}</div>
      <div className="grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        {itemsArray.map((item, i)=>{
          if(variant==="product"){
            return (
              <Dialog>
                <DialogTrigger>
                  <ProductCard product={item} />
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                  
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            )
          }else if(variant==="category"){
            return (
              <CategoryCard category={item} />
            )
          }
        })}
      </div>
    </div>
  )
}