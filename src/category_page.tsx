import {useEffect} from "react";
import {useParams} from "react-router-dom";
import {useCart} from "@/components/cart/cart_provider";
import { Navigate } from "react-router-dom";
import type {Product,ProductCategory,CartItem} from "@/data/database.ts";
import {categories,products} from "@/data/database.ts";
import Header from "@/components/header";
import ItemsGrid from "@/components/ui/items_grid";
import Footer from "@/components/footer";
import ProductCard from "@/components/cards/product_card";
import CategoryCard from "@/components/cards/category_card";
import Counter from "@/components/counter";
import {slugify} from "@/lib/utils";

export default function CategoryPage(){
  const {slug} = useParams();
  const category:ProductCategory|undefined = categories.find(item=>slugify(item.name)===slug);
  console.log(category)
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  
  if(!category){
    return <Navigate to="/404" replace />
  }else{
    return(
      <div className="max-w-[1440px] m-auto">
        <Header className="static"/>
        <div className="min-h-[90vh]">
        <ItemsGrid title={`${category.name} Fragrances`} variant="product"  className="my-10.75">
          {products
            .filter(product => product.category===category.name)
            .map(product => (
              <div className="w-full bg-amber-700">
                <ProductCard product={product as Product} />
              </div>
            ))
          }
        </ItemsGrid >
        <ItemsGrid title="Shop by Category" variant="category" className="mb-6.5" >
          {categories.map(category=>
            <CategoryCard category={category as ProductCategory} />
          )}
        </ItemsGrid>
        </div>
        <Footer  className="bg-secondary-foreground text-secondary flex justify-center align-center p-5 md:py-10"/>
      </div>
    )
  }
}