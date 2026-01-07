import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, View } from "react-native";

export interface ActionProps {
  onPress: (callId: string) => void;
  icon: keyof typeof Ionicons.glyphMap;
  colorIcon: string;
  sizeIcon?: number;
}
interface ActionContainerProps {
  actions: [ActionProps, ...ActionProps[]];
  callId: string;
}

export const ActionsSwipeable = ({ actions, callId }: ActionContainerProps) => {
  return (
    <View className="flex-row items-center">
      {actions.map((action, index) => (
        <TouchableOpacity
          onPress={() => action.onPress(callId)}
          key={index}
          className="p-3"
        >
          <Ionicons
            name={action.icon}
            color={action.colorIcon}
            size={action.sizeIcon ?? 24}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};
