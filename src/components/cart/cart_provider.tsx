import React,{useState, useContext, createContext} from "react";
import {toast} from "sonner";
import type {Product} from "@/data/database.ts";
import { IconCircleCheck } from "@tabler/icons-react";
type CartItem = {product:Product, quantity:number};
type CartContextType = {
  cartItems: CartItem[];
  getCartItem: (product: Product) => void;
  addToCart: (product: Product, quantity: number) => void;
  updateCart: (product: Product, quantity: number) => void;
  removeFromCart: (product: Product) => void;
};
const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({children}:{children:React.ReactNode}){
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  function getCartItem(product: Product) {
    return cartItems.find(item => item.product.name === product.name)
  }
  function addToCart(product:Product, quantity:number){
    setCartItems(prev => [...prev, {product, quantity}])
    toast.success("Added to cart", {
      icon: <IconCircleCheck size={30} className="text-green-500" />, className: "!bg-secondary",
    });
  }
  function updateCart(product:Product, quantity:number){
    setCartItems(prev => prev.map(item =>item.product.name === product.name?{ ...item, quantity }: item))
  }
  
  function removeFromCart(product:Product){
    setCartItems(prev => prev.filter(item => item.product.name !== product.name));
  }
  
  
  return (
    <CartContext.Provider value={{cartItems,getCartItem,addToCart,updateCart, removeFromCart}}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}