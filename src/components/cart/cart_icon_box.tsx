import { IconShoppingCart} from "@/components/icons";

export default function CartIconBox({color, className}){
  return (
    <div className={className}>
    <IconShoppingCart className="h-l w-l" color={color}/>
    <span className="cartItemsCounter"></span>
    </div>
  )
}