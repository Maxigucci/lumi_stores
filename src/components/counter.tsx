import {useState} from "react";
import {useCart} from "@/components/cart/cart_provider";
import {cn} from "@/lib/utils";
import type {CartItem} from "@/data/database.ts";
import { IconPlus, IconMinus, IconX } from "@tabler/icons-react";

export default function Counter({cartItem,variant,className}:{cartItem:CartItem,variant?:"inCard"|"inPage"|"inCart",className?:string}){
  
  const [inputIsEmpty, setInputIsEmpty] = useState<boolean>(false);
  const {updateCart,removeFromCart} = useCart();
  
  return (
    
    <div className={cn("w-full my-m flex align-center justify-center border-2 border-amber-600 rounded-full",variant==="inPage"?"rounded-sm":"", className)}>
      <div className={cn("grid grid-cols-[3fr_4fr_3fr] ",variant==="inPage"?"grid-cols-[2fr_6fr_2fr] text-2xl w-full":"" )}>
      {cartItem.quantity===1&&variant!=="inCart"?
        <button className="flex justify-center items-center" onClick={()=>removeFromCart(cartItem.product)}><IconX className="size-2xl text-red-600"  /></button> :
        <button className={cn("flex justify-center items-center",variant==="inCart"&&cartItem.quantity===1?"bg-black/15 rounded-tl-full rounded-bl-full":"")} onClick={() => {if (cartItem.quantity>1) updateCart(cartItem.product, cartItem.quantity-1)} } disabled={variant==="inCart"&&cartItem.quantity===1}><IconMinus className="size-2xl"  /></button>
      }
      <input type="text" inputMode="numeric" className={cn("min-w-0 bg-amber-600/20 text-center px-2", variant==="inPage"?"":"")} value={inputIsEmpty?"":cartItem.quantity} onChange={e => {
        const val = e.target.value.replace(/[^0-9]/g, "");
        if(val==="0"){
          setInputIsEmpty(true);
        }else if (val===""){
          setInputIsEmpty(true);
          updateCart(cartItem.product, 1);
        }else{
          setInputIsEmpty(false)
          if (val.length<4) updateCart(cartItem.product,parseInt(val))
        }
      }} onBlur={()=>{
        if(inputIsEmpty){
          setInputIsEmpty(false);
          updateCart(cartItem.product, 1);
        }
      }}/>
      <button className="flex justify-center items-center" onClick={()=>updateCart(cartItem.product, cartItem.quantity+1)}><IconPlus className="size-2xl"  /></button>
      </div>
    </div>
  )
}