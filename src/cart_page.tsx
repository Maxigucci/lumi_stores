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
  
  let total = 0;
  cartItems.forEach(item => total+=(item.product.price*item.quantity));
  
  const formatOrder = () => {
    let message = "🛒 *Order Summary*\n\n";
    cartItems.forEach(item => {
      message += `• ${item.product.name}, x${item.quantity} — ₦${(item.product.price * item.quantity).toLocaleString()}\n`;
    });
    message += `\n*Total: ₦${total.toLocaleString()}*`;
    return message;
  };
  const checkout=`https://wa.me/2349130872909?text=${encodeURIComponent(formatOrder())}`;
  
  return(
    <div className="max-w-[1440px] m-auto bg-secondary">
      <Header className="" ref={headerRef} />
      <div className="min-h-[90vh] flex flex-col gap-7 px-8 pb-4" style={{paddingTop: headerHeight+16}}>
        {
          cartItems.length===0?
          <div className="flex flex-col items-center m-auto bg-secondary">
            <IconShoppingCartPlus className="size-[50%] text-muted-foreground mb-3" />
            <div className="text-l mb-2">Your cart is empty!</div>
            <button className="rounded-sm bg-gold text-l text-white px-5 py-2" onClick={toShop}>Shop Now</button>
          </div> :
          <div>
            {cartItems.map(item=> <CartItem key={item.product.name} cartItem={item}/>) }
            <div className="max-w-[1024px] w-full mx-auto text-center sm:text-left">
              <a href={checkout}>
                <button className="text-md w-4/5 sm:w-fit text-center bg-secondary-foreground px-4 py-3 text-secondary font-medium rounded-sm mt-8" >Checkout:  ( {`\u20A6${total.toLocaleString()}`} )</button>
              </a>
            </div>
          </div>
        }
      </div>
      <Footer className="bg-secondary-foreground text-secondary flex justify-center align-center p-5 md:py-10" />
    </div>
  )
}