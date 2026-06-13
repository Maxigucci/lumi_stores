import React from "react";

export default function ItemsGrid({title, variant, id, className, children}: {title?: string, variant?: "blog" | "category" | "product", id?:string, className?:string, children:React.ReactNode}){
  
  return (
    <div id={id} className={className}>
      <div className="text-xl tracking-wide font-bold font-sans underline decoration-gold text-center mb-4">{title}</div>
      <div className={(variant==="product")? "itemsGrid":"categoriesFlex"}>
        {children}
      </div>
    </div>
  )
}