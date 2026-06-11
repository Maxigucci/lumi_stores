import type {CartItem} from "@/data/database.ts";
import {useNavigate} from "react-router-dom";
import {useCart} from "@/components/cart/cart_provider";
import Counter from "@/components/counter";
import {IconTrash} from "@tabler/icons-react";
import {slugify} from "@/lib/utils";


export default function CartItem({cartItem}:{cartItem:CartItem}){
  const {removeFromCart} = useCart();
  
  const navigate = useNavigate();
  const handleClick=()=>{
    navigate(`/product/${slugify(cartItem.product.name)}`);
  }
  
  return (
    <div className="max-w-[1024px] w-full mx-auto mb-6">
      <div className="flex gap-3 mb-2" onClick={handleClick}>
        <img src={cartItem.product.images[0]} loading="lazy" alt={cartItem.product.name} className="w-[30%] max-w-[150px] aspect-[1/1]"/>
        <div className="">
          <div className="font-bold mb-1">{cartItem.product.name}</div>
          <div className="text-muted-foreground">{`\u20A6${cartItem.product.price.toLocaleString()}`}</div>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <button className="flex gap-1 items-center text-l text-amber-600" onClick={() => removeFromCart(cartItem.product)}>
          <IconTrash className="size-l"/>
          <span>Remove</span>
        </button>
        <Counter cartItem={cartItem} variant="inCart" className=" mt-0 mb-0 max-w-[150px] w-[35%] h-fit text-l"/>
      </div>
    </div>
  )
}