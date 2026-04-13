import type {ProductCategory} from "@/data/database.ts";

export default function CategoryCard({category}: ProductCategory){
  return (
    <div>
      <div>{category.name}</div>
      <img src={category.image} alt={`${category.name} image`} />
    </div>
  )
}