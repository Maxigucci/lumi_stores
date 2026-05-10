import {useState,useEffect,useRef} from "react";
import {useCart} from "@/components/cart/cart_provider";
import {useNavigate} from "react-router-dom";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CartItem from "@/components/cart/cart_item";
import {IconShoppingCartPlus} from "@tabler/icons-react";

export default function CartPage(){
  const {cartItems} = useCart();
  
  const headerRef = useRef<HTMLElement>(null)
  const [headerHeight, setHeaderHeight] = useState(0)
  useEffect(() => {
    window.scrollTo(0, 0);
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight)
    }
  }, [])
  
  const navigate = useNavigate()
  const toShop=()=>{
    navigate("/#shop");
  }
  
  return(
    <div className="max-w-[1440px] m-auto bg-secondary">
      <Header className="" ref={headerRef} />
      <div className="min-h-[90vh] flex flex-col gap-7 px-8 pb-4" style={{paddingTop: headerHeight+16}}>
        {
          cartItems.length===0?
          <div className="flex flex-col items-center m-auto bg-secondary">
            <IconShoppingCartPlus className="size-[50%] text-muted-foreground mb-3" />
            <div className="text-l mb-2">Your cart is empty!</div>
            <button className="rounded-sm bg-amber-600 text-l text-white px-5 py-2" onClick={toShop}>Shop Now</button>
          </div> :
          cartItems.map(item=> <CartItem key={item.product.name} cartItem={item}/>)
        }
      </div>
      <Footer className="bg-secondary-foreground text-secondary flex justify-center align-center p-5 md:py-10" />
    </div>
  )
}