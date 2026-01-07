import { Ionicons } from "@expo/vector-icons";
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import {
  ButtonIconVariantProps,
  ButtonTextVariants,
  ButtonVariants,
} from "./buttonIcon.variants";

interface ButtonIconProps
  extends ButtonIconVariantProps,
    TouchableOpacityProps {
  onPress?: () => void;
  icon: keyof typeof Ionicons.glyphMap;
  text?: string;
}
export const ButtonIcon = ({
  onPress,
  variant,
  icon,
  text,
  disabled,
}: ButtonIconProps) => {
  return (
    <View className="flex-row">
      <TouchableOpacity
        onPress={onPress}
        className={ButtonVariants({ variant })}
        disabled={disabled}
      >
        <Ionicons
          name={icon}
          size={18}
          color={variant === "primary" ? "#f9fafa" : "#1e2024"}
        />
        {text && (
          <Text className={ButtonTextVariants({ variant })}>{text}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};
