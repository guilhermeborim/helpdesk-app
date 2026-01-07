import { Text, TouchableOpacity } from "react-native";
import {
  ButtonTextVariants,
  ButtonVariantProps,
  ButtonVariants,
} from "./button.variants";

interface ButtonProps extends ButtonVariantProps {
  onPress?: () => void;
  children: React.ReactNode;
}
export const Button = ({
  onPress,
  children,
  variant,
  disabled,
}: ButtonProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={ButtonVariants({ disabled, variant })}
    >
      <Text className={ButtonTextVariants({ variant })}>{children}</Text>
    </TouchableOpacity>
  );
};
