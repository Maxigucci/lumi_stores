import type {ProductCategory} from "@/data/database.ts";

export default function CategoryCard({category}: {category: ProductCategory}){
  return (
    <div className="categoryCard">
      <img src={category.image} loading="lazy" alt={`${category.name} image`} className="cardImage"/>
      <h1>{category.name}</h1>
    </div>
  )
}