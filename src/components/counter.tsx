import {useState} from "react";
import {useCart} from "@/components/cart/cart_provider";
import type {Product,CartItem} from "@/data/database.ts";
import { IconPlus, IconMinus } from "@tabler/icons-react";

export default function Counter({cartItem,variant}:{cartItem:CartItem,variant:"card"|"page"|"cart"}){
  
  const [inputIsEmpty, setInputIsEmpty] = useState<boolean>(false);
  const {cartItems,getCartItem,updateCart,removeFromCart} = useCart();
  
  return (
    
    <div className="mb-3 flex align-center gap-2">
      <button className=""><IconMinus size={18}  /></button>
      <input type="text" inputMode="numeric" className="w-[4ch] bg-amber-600/20 text-center px-2" value={inputIsEmpty?"":cartItem.quantity} onChange={e => {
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
      }} onBlur={e=>{
        if(inputIsEmpty){
          setInputIsEmpty(false);
          updateCart(cartItem.product, 1);
        }
      }}/>
      <button className=""><IconPlus size={18}  /></button>
    </div>
  )
}