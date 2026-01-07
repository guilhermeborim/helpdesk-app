import { tv, type VariantProps } from "tailwind-variants";

export const InputVariants = tv({
  slots: {
    container: "w-full",
    wrapper: "flex-row items-center border-b border-gray-500",
    input: "bg-transparent text-gray-100 text-base flex-1",
    label: "text-xs text-gray-300 font-bold uppercase",
    error: "text-sm text-feedback-danger mt-1",
  },
  variants: {
    isFocused: {
      true: {
        wrapper: "border-blue-base",
        label: "text-blue-base",
      },
    },
    isError: {
      true: {
        wrapper: "border-feedback-danger",
        label: "text-feedback-danger",
      },
    },
    isDisabled: {
      true: {
        wrapper: "opacity-50",
        input: "text-gray-300",
      },
    },
  },
  defaultVariants: {
    isFocused: false,
    isError: false,
    isDisabled: false,
  },
});

export type InputVariantsProps = VariantProps<typeof InputVariants>;
