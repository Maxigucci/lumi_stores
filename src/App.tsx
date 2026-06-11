import { Routes, Route } from "react-router";
import { useEffect, lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { CartProvider } from "@/components/cart/cart_provider";
import Header from "@/components/header";
import { EmblaCarousel } from "@/components/Hero/carousel";
import ItemsGrid from "@/components/ui/items_grid";
import type {ProductCategory, Product} from "@/data/database.ts";
import {categories, products} from "@/data/database.ts";
import ProductCard from "@/components/cards/product_card";
import CategoryCard from "@/components/cards/category_card";

import { Toaster } from "@/components/ui/sonner";
import Footer from "@/components/footer";

const ProductPage = lazy(() => import("@/product_page"));
const CategoryPage = lazy(() => import("@/category_page"));
const Page404 = lazy(() => import("@/404"));
const CartPage = lazy(() => import("@/cart_page"));

export default function App() {
  return (
    <CartProvider>
      <div className="h-full">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/french-perfumes" element={<h1>french perfume</h1>} />
            <Route path="/arabic-perfumes" element={<h1>arabic perfume</h1>} />
            <Route path="/unboxed-perfumes" element={<h1>unboxed perfume</h1>} />
            <Route path="/blog" element={<h1>Blog</h1>} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/404" element={<Page404 />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </Suspense>
        <Toaster duration={1300} position="bottom-center" toastOptions={{
          classNames: {
            title: "text-base ml-m",
          },
        }}/>
      </div>
    </CartProvider>
  );
}

function HomePage() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#shop") document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  return (
    <div className="max-w-[1440px] mx-auto min-h-screen">
      <Header className="max-w-full" />
      <EmblaCarousel />
      <div id="shop">
        <ItemsGrid title="Shop by Category" variant="category" className="mb-6.5 no-scrollbar" >
          {categories.map(category=>
            <CategoryCard category={category as ProductCategory} />
          )}
        </ItemsGrid>
        <ItemsGrid title="Explore the Collection" variant="product"  className="mb-10.75">
          {products.map(product=>
            <div className="w-full bg-amber-700">
              <ProductCard product={product as Product} />
            </div>
          )}
        </ItemsGrid >
      </div>
      <Footer className="bg-secondary-foreground text-secondary flex justify-center align-center p-5 md:py-10" />
    </div>
  );
}