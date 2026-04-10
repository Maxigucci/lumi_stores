import { IconShoppingCart} from "@/components/icons";

type prop = {
  color?: string;
  className?: string;
}

export default function CartIconBox({color, className
}: prop){
  return (
    <div className={className}>
    <IconShoppingCart className="h-l w-l" color={color}/>
    <span className="cartItemsCounter"></span>
    </div>
  )
}