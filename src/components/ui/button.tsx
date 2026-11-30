import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// 外觀定義在 src/styles/ui-recipes.css（全站一份）：這裡只把 variant／size 對到那裡的 class，
// 讓 React、Astro（AdminButton）與頁面 HTML 長得一模一樣。呼叫端的 className（Tailwind utility）仍可覆蓋。
const buttonVariants = cva("", {
  variants: {
    variant: {
      default: "btn",
      destructive: "btn danger",
      outline: "btn-secondary",
      secondary: "btn-secondary",
      ghost: "btn-secondary is-ghost",
      "danger-soft": "btn-danger",
      link: "inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline",
    },
    size: {
      default: "",
      xs: "btn--xs",
      sm: "btn--sm",
      lg: "btn--lg",
      icon: "btn--icon",
      "icon-xs": "btn--icon-xs",
      "icon-sm": "btn--icon-sm",
      "icon-lg": "btn--icon-lg",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
})

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
