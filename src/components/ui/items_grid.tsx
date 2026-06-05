import React from "react";
import type {Blog, ProductCategory, Product} from "@/data/database.ts";
import {blogs, categories, products} from "@/data/database.ts";
import ProductCard from "@/components/cards/product_card";
import CategoryCard from "@/components/cards/category_card";

export default function ItemsGrid({title, variant, id, className, children}: {title?: string, variant?: "blog" | "category" | "product", id?:string, className?:string, children:React.ReactNode}){
  
  return (
    <div id={id} className={className}>
      <div className="text-xl tracking-wide font-bold underline decoration-amber-600 text-center mb-4">{title}</div>
      <div className={(variant==="product")? "itemsGrid":"categoriesFlex"}>
        {children}
      </div>
    </div>
  )
}