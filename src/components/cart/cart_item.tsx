import type {CartItem} from "@/data/database.ts";
import Counter from "@/components/counter";

export default function CartItem({cartItem}:{cartItem:CartItem}){
  return (
    <div className="max-w-[1200px] w-full mx-auto ">
      <div className="flex gap-3">
        <img src={cartItem.product.images[0]} alt={cartItem.product.name} className="w-[35%] max-w-[200px] aspect-[1/1]"/>
        <div className="">
          <div>{cartItem.product.name}</div>
          <div>{`\u20A6${cartItem.product.price.toLocaleString()}`}</div>
        </div>
      </div>
      <div className="flex ">
        <div></div>
        <Counter cartItem={cartItem} variant="inCart" className="max-w-[260px] w-[35%] text-xl"/>
      </div>
    </div>
  )
}