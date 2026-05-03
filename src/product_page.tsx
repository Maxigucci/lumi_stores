import {useEffect} from "react";
import {useParams} from "react-router-dom";
import { Navigate } from "react-router-dom";
import type {Product} from "@/data/database.ts";
import {products} from "@/data/database.ts";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductCarousel from "@/components/product_carousel.tsx"

export default function ProductPage(){
  const {name} = useParams();
  const product: Product = products.find(item=>item.name===name);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  if(!product){
    return <Navigate to="/404" />
  }else{
    return(
      <>
      <Header className="static"/>
      <div className="flex min-h-[90vh] p-m">
        <div className="flex flex-col md:grid md:grid-cols-2 max-w-[600px] md:max-w-[1440px] bg-secondary m-auto">
          <ProductCarousel images={product.images}/>
          <div>
            <div className="">{product.name}</div>
            <div className="">{product.price}</div>
            <div className="">Description</div>
            <div className="">{product.description}</div>
            <div className="">
              <button className=""></button>
              <input type="" />
              <button className=""></button>
            </div>
            <button>Add to Cart</button>
          </div>
        </div>
      </div>
      <Footer  className="bg-secondary-foreground text-secondary flex justify-center align-center p-5 md:py-10"/>
      </>
    )
  }

  
}