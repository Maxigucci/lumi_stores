import "@/index.css"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function slide1Content(){
  return(
    <div className="slideContent">
      <h1 className="heroHeading">Luxury Fragrance Collection</h1>
      <p className="heroParagraph">Original perfumes only—shop premium scents confidently</p>
      <button className="heroBtn">Shop Now</button>
    </div>
  )
}

export function slide2Content(){
  return(
    <div className="slideContent">
      <h1 className="heroHeading">French and Arabic Perfumes</h1>
      <p className="heroParagraph">Enjoy scents for every occasion</p>
      <button className="heroBtn">Explore</button>
    </div>
  )
}

export function slide3Content(){
  return(
    <div className="slideContent">
      <h1 className="heroHeading" >Affordable Luxury</h1>
      <p className="heroParagraph">Original unboxed perfumes at better prices</p>
      <button className="heroBtn">View Deals</button>
    </div>
  )
}