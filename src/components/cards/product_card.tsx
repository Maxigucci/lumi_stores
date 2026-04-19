import React from "react";
import type {Product} from "@/data/database.ts";

export default function ProductCard({product, ...props}: { product: Product } & React.ComponentPropsWithoutRef<'div'>){
  return (
    <div className="w-full h-full flex flex-col text-left bg-secondary" {...props}>
      <img src={product.images[0]} alt={`${product.name} image`} className="aspect-[5/4] w-full object-cover"/>
      <div className="flex-1 flex flex-col text-sm px-s">
        <div className=" font-bold mt-m mb-xxs">{product.name}</div>
        <div className="text-muted-foreground mb-auto">{`\u20A6${product.price.toLocaleString()}`}</div>
        <div className="flex justify-center">
          <button className="w-fit bg-secondary-foreground text-secondary mt-m mb-m px-s py-xs rounded-sm">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}