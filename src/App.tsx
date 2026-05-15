import {Routes, Route} from "react-router";
import {useEffect} from "react";
import {useLocation} from "react-router-dom";
import {CartProvider} from "@/components/cart/cart_provider"
import Header from "@/components/header";
import {EmblaCarousel} from "@/components/Hero/carousel";
import ItemsGrid from "@/components/ui/items_grid";
import {Toaster} from "@/components/ui/sonner"
import Footer from "@/components/footer";
import ProductPage from "@/product_page";
import Page404 from "@/404";
import CartPage from "@/cart_page";


export default function App() {
  
  return (
    <CartProvider >
      <div className="h-full">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/french-perfumes" element={<h1>french perfume</h1>} />
          <Route path="/arabic-perfumes" element={<h1>arabic perfume</h1>} />
          <Route path="/unboxed-perfumes" element={<h1>unboxed perfume</h1>} />
          <Route path="/blog" element={<h1>Blog</h1>} />
          <Route path="/product/:name" element={<ProductPage/>} />
          <Route path="/404" element={<Page404/>} />
          <Route path="/cart" element={<CartPage/>} />
        </Routes>
        <Toaster duration={1300} position="bottom-center" toastOptions={{
          classNames: {
            title: "text-base ml-m",
          },
        }}/>
      </div>
    </CartProvider>
  )
}

function HomePage(){
  const {hash} = useLocation();
  useEffect(()=>{
    if(hash==="#shop") document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  },[hash])
  return(
    <div className="max-w-[1440px] mx-auto min-h-screen">
      <Header className="max-w-full"/>
      <EmblaCarousel />
      <div id="shop">
      <ItemsGrid title="Shop by Category" variant="category" className="mb-6.5"/>
      <ItemsGrid title="Explore the Collection" variant="product" className="mb-10.75"/>
      </div>
      <Footer  className="bg-secondary-foreground text-secondary flex justify-center align-center p-5 md:py-10"/>
    </div>
  )
}