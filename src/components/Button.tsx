import React, { ButtonHTMLAttributes, HTMLAttributes } from 'react'
import { cva } from 'class-variance-authority'


const classes = cva(
  "border h-12 rounded-full px-6  font-semibold flex items-center justify-center",
  {
    variants: {
      variant: {
        primary: "bg-lime-500 text-neutral-950 border-lime-400 hover:bg-lime-600",
        secondary: "bg-transparent text-white border-white/15 hover:bg-white/10",
      },
        size:{
        sm:'h-10'
    }
    },
    defaultVariants: {
      variant: "primary",
    },
  
    
    
  }
)

function Button(props:{variant : "primary"|"secondary";

    size?:'sm'
} & ButtonHTMLAttributes<HTMLButtonElement>) {
const {variant,className,size,...otherProps}=props;

  return (
    <button className={classes({variant,
        size,
        className})} {...otherProps}/>
  )
}

export default Button;