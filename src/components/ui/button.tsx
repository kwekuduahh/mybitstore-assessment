import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-mbs-primary text-mbs-font-primary hover:bg-mbs-primary/90 rounded-xs",
        destructive:
          "bg-mbs-destructive text-mbs-font-primary hover:bg-mbs-destructive/90 focus-visible:ring-mbs-destructive/20 dark:focus-visible:ring-mbs-destructive/40 dark:bg-mbs-destructive/60",
        outline:
          "border bg-mbs-background shadow-xs hover:bg-mbs-background hover:text-mbs-font-primary dark:bg-mbs-input/30 dark:border-mbs-input dark:hover:bg-mbs-input/50",
        secondary:
          "bg-mbs-secondary text-mbs-font-primary hover:bg-mbs-secondary/80",
        ghost:
          "hover:bg-mbs-background text-mbs-font-primary hover:text-mbs-font-primary",
        link: "text-mbs-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
