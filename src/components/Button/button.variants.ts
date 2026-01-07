import { tv, type VariantProps } from "tailwind-variants";

export const ButtonVariants = tv({
  base: "w-full rounded-md py-3",
  variants: {
    variant: {
      primary: "bg-gray-200",
      secondary: "bg-gray-500",
    },
    disabled: {
      true: "pointer-events-none opacity-50",
      false: "",
    },
  },
  defaultVariants: {
    disabled: false,
    variant: "primary",
  },
});

export const ButtonTextVariants = tv({
  base: "text-base font-bold text-center",
  variants: {
    variant: {
      primary: "text-gray-600",
      secondary: "text-gray-200",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export interface ButtonVariantProps
  extends VariantProps<typeof ButtonVariants> {}
