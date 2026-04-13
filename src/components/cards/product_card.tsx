import type {Product} from "@/data/database.ts";
export default function ProductCard({product}: Product){
  return (
    <div>
      <img src={product.images[0]} alt={`${product.name} image`} />
      <div>
        <div className="">{product.name}</div>
        <div className="mb-auto">{product.price}</div>
        <button ></button>
      </div>
    </div>
  )
}