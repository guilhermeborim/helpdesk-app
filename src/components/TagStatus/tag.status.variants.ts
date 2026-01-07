import { tv, type VariantProps } from "tailwind-variants";

export const TagStatusVariants = tv({
  base: "flex-row rounded-full p-2 gap-1",
  variants: {
    variant: {
      new: "bg-feedback-open/20",
      info: "bg-blue-light/20",
      success: "bg-feedback-done/20",
      danger: "bg-feedback-danger/20",
    },
  },
  defaultVariants: {
    variant: "new",
  },
});

export const TagStatusTextVariants = tv({
  base: "text-sm font-bold",
  variants: {
    variant: {
      new: "text-feedback-open",
      info: " text-blue-base",
      success: "text-feedback-done",
      danger: "text-feedback-danger",
    },
  },
  defaultVariants: {
    variant: "new",
  },
});

export interface TagStatusVariantsProps
  extends VariantProps<typeof TagStatusVariants> {}
