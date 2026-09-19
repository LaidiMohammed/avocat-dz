import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

// install @radix-ui/react-slot
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a86a] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        gold: "bg-gradient-to-b from-[#e8cf9a] to-[#c9a86a] text-[#070b14] shadow-[0_8px_30px_-6px_rgba(201,168,106,0.5)] hover:shadow-[0_8px_40px_-6px_rgba(201,168,106,0.7)] hover:brightness-105",
        dark: "bg-[#0b1220] text-white border border-white/10 hover:bg-[#131d33]",
        ghost: "text-white/80 hover:text-white hover:bg-white/10",
        outline: "border border-[#c9a86a]/40 text-[#e8cf9a] hover:bg-[#c9a86a]/10",
        light: "bg-white text-[#070b14] hover:bg-white/90 shadow-lg",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6",
        lg: "h-13 px-8 py-3.5 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "gold", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
