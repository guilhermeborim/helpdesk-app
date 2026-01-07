import { tv, type VariantProps } from "tailwind-variants";

export const ButtonVariants = tv({
  base: "rounded-md flex flex-row items-center justify-center gap-2 px-2 py-1",
  variants: {
    variant: {
      primary: "bg-gray-200",
      secondary: "bg-gray-500",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export const ButtonTextVariants = tv({
  base: "text-xs font-bold",
  variants: {
    variant: {
      primary: "text-gray-500",
      secondary: "text-gray-200",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export interface ButtonIconVariantProps
  extends VariantProps<typeof ButtonVariants> {}
