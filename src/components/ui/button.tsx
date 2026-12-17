import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-3 rounded-button whitespace-nowrap text-xs uppercase tracking-[0.16em] font-medium transition-[transform,opacity,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-accent disabled:pointer-events-none disabled:opacity-50 min-h-[44px]",
  {
    variants: {
      variant: {
        default: "border border-mm-ink bg-mm-ink text-white hover:bg-mm-accent hover:border-mm-accent",
        alternate: "border border-white bg-white text-mm-ink hover:bg-mm-sand",
        secondary: "border border-mm-ink/35 text-mm-ink hover:border-mm-ink",
        "secondary-alt": "border border-white/55 text-white hover:border-white",
        wave: "mm-wave-btn border border-white/55 text-white bg-transparent",
        "wave-dark": "mm-wave-btn border border-mm-ink/35 text-mm-ink bg-transparent",
        link: "gap-2 text-mm-ink underline-offset-4 hover:underline min-h-0",
        "link-alt": "gap-2 text-white underline-offset-4 hover:underline min-h-0",
      },
      size: {
        default: "px-8 py-3.5",
        sm: "px-5 py-2.5",
        link: "p-0",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    iconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
  };

function Button({
  className,
  variant,
  size,
  asChild = false,
  iconLeft,
  iconRight,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {iconLeft}
      <Slottable>{children}</Slottable>
      {iconRight}
    </Comp>
  );
}

export { Button, buttonVariants };
export type { ButtonProps };
