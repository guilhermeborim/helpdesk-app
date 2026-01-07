import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import {
  TagStatusTextVariants,
  TagStatusVariants,
  TagStatusVariantsProps,
} from "./tag.status.variants";

interface TagsStatusProps extends TagStatusVariantsProps {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
}

export const TagStatus = ({ variant, icon, text }: TagsStatusProps) => {
  const colorIcon =
    variant === "danger"
      ? "#d03e3e"
      : variant === "info"
      ? "#355ec5"
      : variant === "new"
      ? "#cc3d6a"
      : "#508b26";

  return (
    <View className={TagStatusVariants({ variant })}>
      {icon && <Ionicons name={icon} size={18} color={colorIcon} />}
      <Text className={TagStatusTextVariants({ variant })}>{text}</Text>
    </View>
  );
};
