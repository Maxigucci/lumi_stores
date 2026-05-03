import React,{useState, useContext, createContext} from "react";
import {toast} from "sonner";
import type {Product} from "@/data/database.ts";
import { IconCircleCheck, IconCircleCheckFilled } from "@tabler/icons-react";
type CartItem = {product:Product, quantity:number};
type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (product: Product) => void;
};
const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({children}:{children:React.ReactNode}){
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  function addToCart(product:Product, quantity:number){
    setCartItems(prev => {
      let existingItem = prev.find(item=>item.product.name===product.name);
      if(existingItem){
        return prev.map(item=>(item.product.name===product.name)?{...item,quantity:item.quantity+1}:item)
      }else{
        return [...prev, {product,quantity}]
      }
    })
    toast.success("Added to cart", {
  icon: <IconCircleCheck size={30} className="text-green-500" />,
  className: "!bg-secondary",
});
  }
  function removeFromCart(product:Product){
    return product;
  }
  
  return (
    <CartContext.Provider value={{cartItems, addToCart, removeFromCart}}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}