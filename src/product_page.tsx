import {useEffect} from "react";
import {useParams} from "react-router-dom";
import {useCart} from "@/components/cart/cart_provider";
import { Navigate } from "react-router-dom";
import type {Product,CartItem} from "@/data/database.ts";
import {products} from "@/data/database.ts";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductCarousel from "@/components/product_carousel.tsx";
import Counter from "@/components/counter";
import {slugify} from "@/lib/utils";

export default function ProductPage(){
  const {slug} = useParams();
  const product:Product|undefined = products.find(item=>slugify(item.name)===slug);
  const {cartItems,addToCart} = useCart();
  const existingItem:CartItem|undefined = cartItems.find(item => item.product.name === product?.name);
  console.log(slugify(products[0].name))
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  if(!product){
    return <Navigate to="/404" replace />
  }else{
    return(
      <div className="max-w-[1440px] m-auto">
      <Header className="static"/>
      <div className="flex min-h-[90vh] p-m">
        <div className="flex flex-col md:grid md:grid-cols-[4fr_3fr] gap-5 max-w-[600px] md:max-w-[1024px] bg-secondary m-auto px-5 py-4">
          <ProductCarousel images={product.images}/>
          <div>
            <div className="text-xl mb-1">{product.name}</div>
            <div className="text-lg mb-1 text-muted-foreground">{`\u20A6${product.price.toLocaleString()}`}</div>
            <hr className="border-t-2 mb-4" />
            <div className="font-bold mb-1">Description</div>
            <div className="mb-10">{product.description}</div>
            
            {(existingItem)? <Counter cartItem={existingItem} variant="inPage" />: 
            <button className="text-lg w-full text-center bg-amber-700 p-2 text-secondary font-medium rounded-sm" onClick={() => addToCart(product,1)}>Add to Cart</button>}
          </div>
        </div>
      </div>
      <Footer  className="bg-secondary-foreground text-secondary flex justify-center align-center p-5 md:py-10"/>
      </div>
    )
  }

  
}