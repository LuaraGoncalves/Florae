import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-moss text-primary hover:bg-cream focus-visible:outline-moss",
        dark: "bg-primary text-cream shadow-sm hover:bg-leaf focus-visible:outline-primary",
        outline: "border border-moss/60 text-moss hover:bg-moss hover:text-primary focus-visible:outline-moss",
        subtle: "border border-border bg-white text-primary hover:border-primary/40 hover:bg-cream focus-visible:outline-primary",
        ghost: "text-primary hover:bg-primary/[0.07] focus-visible:outline-primary",
        onDark: "text-cream/85 hover:bg-cream/10 hover:text-cream focus-visible:outline-moss"
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-3 text-xs",
        icon: "h-10 w-10 px-0"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
