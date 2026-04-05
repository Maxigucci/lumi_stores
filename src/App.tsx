import {Routes, Route} from "react-router"

export default function App() {
  return (
    <>
    
    
    <Routes>
      <Route path="/" element={<h1>Home</h1>} />
      <Route path="/french-perfumes" element={<h1>french perfume</h1>} />
      <Route path="/arabic-perfumes" element={<h1>arabic perfume</h1>} />
      <Route path="/unboxed-perfumes" element={<h1>unboxed perfume</h1>} />
      <Route path="/blog" element={<h1>Blog</h1>} />
    </Routes>
    </>
  )
}
