import {Routes, Route} from "react-router";
import Header from "@/components/header";
import {EmblaCarousel} from "@/components/Hero/carousel";
import ItemsGrid from "@/components/ui/items_grid";

export default function App() {
  return (
    <div className="h-full">
    <Page />
    
    <Routes>
      <Route path="/" element={<h1>Home</h1>} />
      <Route path="/french-perfumes" element={<h1>french perfume</h1>} />
      <Route path="/arabic-perfumes" element={<h1>arabic perfume</h1>} />
      <Route path="/unboxed-perfumes" element={<h1>unboxed perfume</h1>} />
      <Route path="/blog" element={<h1>Blog</h1>} />
    </Routes>
    </div>
  )
}

function Page(){
  return(
    <div className="max-w-[1440px] mx-auto h-full">
      <Header />
      <EmblaCarousel />
      <ItemsGrid variant="category"/>
      <ItemsGrid variant="product"/>
    </div>
  )
}