import { tv, type VariantProps } from "tailwind-variants";

export const SelectVariants = tv({
  slots: {
    container: "w-full",
    label: "text-xs text-gray-300 font-bold uppercase",
    error: "text-sm text-feedback-danger mt-1",
  },
  variants: {
    isError: {
      true: {
        wrapper: "border-feedback-danger",
        label: "text-feedback-danger",
      },
    },
  },
  defaultVariants: {
    isError: false,
  },
});

export type SelectVariantsProps = VariantProps<typeof SelectVariants>;
