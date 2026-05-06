import {useState} from "react";
import {useNavigate} from "react-router-dom";
import type {Product} from "@/data/database.ts";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import {useCart} from "@/components/cart/cart_provider";
import Counter from "@/components/counter";

export default function ProductCard({product}: { product: Product }){
  const {cartItems,addToCart} = useCart();
  const existingItem = cartItems.find(item => item.product.name === product.name)
  const navigate = useNavigate();
  
  const handleClick=()=>{
    navigate(`/product/${product.name}`);
  }
  
  
  return (
   
   <div className="w-full h-full flex flex-col text-left bg-secondary" onClick={handleClick}>
      <img src={product.images[0]} alt={`${product.name} image`} className="aspect-[5/4] w-full object-cover"/>
      <div className="flex-1 flex flex-col text-sm px-s">
        <div className=" font-bold mt-m mb-xxs">{product.name}</div>
        <div className="text-muted-foreground mb-auto">{`\u20A6${product.price.toLocaleString()}`}</div>
        <div className="flex justify-center" onClick={e => e.stopPropagation()}>
          {(existingItem)? <Counter cartItem={existingItem}/>: 
            <button onClick={e=>{e.stopPropagation(); addToCart(product, 1)}} className="w-fit bg-secondary-foreground text-secondary mt-m mb-m px-s py-xs rounded-sm">Add to Cart</button>
          }
        </div>
      </div>
    </div>
    
    /**
    <>
    <Dialog>
      <DialogTrigger render={(props)=>(
        <div className="w-full h-full flex flex-col text-left bg-secondary" {...props}>
          <img src={product.images[0]} alt={`${product.name} image`} className="aspect-[5/4] w-full object-cover"/>
          <div className="flex-1 flex flex-col text-sm px-s">
            <div className=" font-bold mt-m mb-xxs">{product.name}</div>
            <div className="text-muted-foreground mb-auto">{`\u20A6${product.price.toLocaleString()}`}</div>
            <div className="flex justify-center">
              <button onClick={(e)=>{e.stopPropagation(); addToCart(product,productQty)}} className="w-fit bg-secondary-foreground text-secondary mt-m mb-m px-s py-xs rounded-sm">Add to Cart</button>
            </div>
          </div>
        </div>
      )} />
      <DialogContent>
        <DialogHeader>
          {product.description}
        </DialogHeader>
      </DialogContent>
    </Dialog>
    
    </>
    **/
  )
}