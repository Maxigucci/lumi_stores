import type {Product} from "@/data/database.ts";
import type { Dialog } from "@base-ui/react";

export default function ProductCard({product, ...props}: { product: Product } & Dialog.Trigger.RenderProps){
  return (
    <div className="w-full aspect-[2/3] flex flex-col text-left bg-secondary" {...props}>
      <img src={product.images[0]} alt={`${product.name} image`} className="aspect-[5/4] w-full object-cover"/>
      <div className="flex-1 flex flex-col px-m pt-s">
        <div className="text-lg font-bold">{product.name}</div>
        <div className="text-lg text-muted-foreground mb-auto">{`\u20A6${product.price}`}</div>
        <div className="flex justify-center">
          <button className="w-fit bg-secondary-foreground text-secondary mb-m px-s py-xs rounded-sm">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}