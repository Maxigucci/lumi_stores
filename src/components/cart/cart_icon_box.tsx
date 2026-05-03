import { IconShoppingCart} from "@/components/icons";
import {useCart} from "@/components/cart/cart_provider";

type prop = {
  color?: string;
  className?: string;
}


export default function CartIconBox({color, className
}: prop){
  const {cartItems} = useCart();
  let numOfItemsInCart = 0;
  cartItems.forEach(item=>{
    numOfItemsInCart+=item.quantity;
  });
  return (
    <div className={className}>
    <IconShoppingCart className="h-l w-l" color={color}/>
    <span className="cartItemsCounter">{numOfItemsInCart}</span>
    </div>
  )
}