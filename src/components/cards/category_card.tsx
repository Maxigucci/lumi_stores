import {useNavigate} from "react-router-dom";
import type {ProductCategory} from "@/data/database.ts";
import {slugify} from "@/lib/utils";

export default function CategoryCard({category}: {category: ProductCategory}){
  const navigate = useNavigate();
  const handleClick=()=>{
    navigate(`/category/${slugify(category.name)}`);
  }
  
  return (
    <div className="categoryCard" onClick={handleClick}>
      <img src={category.image} loading="lazy" alt={`${category.name} image`} className="cardImage"/>
      <h1>{category.name}</h1>
    </div>
  )
}