import {useState,useEffect,useRef} from "react";
import {useCart} from "@/components/cart/cart_provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CartItem from "@/components/cart/cart_item";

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
  
  return(
    <div className="max-w-[1440px] m-auto bg-secondary">
      <Header className="" ref={headerRef} />
      <div className="min-h-[90vh] flex flex-col gap-7 px-8 pb-4" style={{paddingTop: headerHeight+16}}>
        {
          cartItems.length===0?
          <div className="m-auto">
            nothing in cart
          </div> :
          cartItems.map(item=> <CartItem key={item.product.name} cartItem={item}/>)
        }
      </div>
      <Footer className="bg-secondary-foreground text-secondary flex justify-center align-center p-5 md:py-10" />
    </div>
  )
}