import { Text, View } from "react-native";
import {
  TagTimeTextVariants,
  TagTimeVariants,
  TagTimeVariantsProps,
} from "./tag.time.variants";

interface TagsTimeProps extends TagTimeVariantsProps {}

export const TagTime = ({ variant }: TagsTimeProps) => {
  return (
    <View className={TagTimeVariants({ variant })}>
      <Text className={TagTimeTextVariants({ variant })}>Label</Text>
    </View>
  );
};
