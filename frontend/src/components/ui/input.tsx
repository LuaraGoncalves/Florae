import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-lg border border-border bg-white px-4 text-sm text-primary outline-none transition placeholder:text-primary/45 focus:border-primary focus:ring-4 focus:ring-moss/50",
        className
      )}
      {...props}
    />
  );
}
