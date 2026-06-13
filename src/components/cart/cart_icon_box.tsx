import {useNavigate, useLocation} from "react-router-dom";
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
  
  const navigate = useNavigate();
  const location = useLocation();
  const handleClick=()=>{
    if(location.pathname!=="/cart") navigate("/cart");
  }
  
  return (
    <div className={className} onClick={handleClick}>
    <IconShoppingCart strokeWidth={1.25} className="h-l w-l" color={color}/>
    <span className="cartItemsCounter">{numOfItemsInCart}</span>
    </div>
  )
}