import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-xs font-semibold uppercase tracking-[0.16em] transition-[transform,box-shadow,background-color,border-color,color] duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:pointer-events-none disabled:opacity-50 min-h-12 px-8 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-gold text-black hover:bg-champagne shadow-[0_4px_20px_rgba(201,168,106,0.2)] hover:shadow-[0_8px_32px_rgba(201,168,106,0.32)] hover:-translate-y-0.5",
        secondary:
          "border border-gold/70 bg-transparent text-warm-900 hover:bg-gold/8 hover:border-gold hover:text-warm-900",
        ghost:
          "text-gold-text hover:text-gold-text-hover bg-transparent px-0 min-h-0 tracking-[0.14em] underline-offset-4 hover:underline active:scale-100",
        outline:
          "border border-ivory/35 bg-transparent text-ivory hover:bg-white/6 hover:border-gold/50 backdrop-blur-sm",
        whatsapp: "bg-whatsapp text-white hover:bg-whatsapp/90 tracking-normal active:scale-[0.98]",
      },
      size: {
        default: "h-12 px-8",
        lg: "h-14 px-10 text-[13px]",
        sm: "h-11 px-6 text-[11px]",
        icon: "h-11 w-11 min-h-0 p-0 tracking-normal",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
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
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
