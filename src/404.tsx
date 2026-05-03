import Header from "@/components/header";
import Footer from "@/components/footer";

export default function $404(){
  return (
    <>
      <Header className="static"/>
      <div className="min-h-[100vh]">404, Page not Found</div>
      <Footer  className="bg-secondary-foreground text-secondary flex justify-center align-center p-5 md:py-10"/>
    </>
  )
}