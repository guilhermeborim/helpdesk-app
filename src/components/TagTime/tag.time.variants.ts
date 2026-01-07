import { tv, type VariantProps } from "tailwind-variants";

export const TagTimeVariants = tv({
  base: "flex-row p-2 gap-1 border border-gray-400 rounded-full",
  variants: {
    variant: {
      none: "bg-transparent",
      selected: "bg-blue-base border-none border-transparent",
      read: "bg-transparent border border-gray-500",
    },
  },
  defaultVariants: {
    variant: "none",
  },
});

export const TagTimeTextVariants = tv({
  base: "text-sm font-bold text-gray-200 overflow-hidden",
  variants: {
    variant: {
      none: "",
      selected: "text-gray-600",
      read: " text-gray-400",
    },
  },
  defaultVariants: {
    variant: "none",
  },
});

export interface TagTimeVariantsProps
  extends VariantProps<typeof TagTimeVariants> {}
