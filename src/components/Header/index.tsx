import { Ionicons } from "@expo/vector-icons";
import { DrawerToggleButton } from "@react-navigation/drawer";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useUserStore } from "../../shared/store/auth";

export const Header = () => {
  const { logout, userData } = useUserStore();

  return (
    <View className="flex-row gap-3 mt-10 mb-6 items-center justify-between px-5">
      <View className="items-center flex-row">
        <View className="bg-gray-200 rounded-md mr-4">
          <DrawerToggleButton tintColor="white" />
        </View>
        <View className="flex-row items-center gap-3">
          <Image
            source={require("../../assets/Logo.png")}
            width={44}
            height={44}
          />
          <View>
            <Text className="text-gray-600 font-bold text-2xl">HelpDesk</Text>
            <Text className="text-blue-light font-bold text-xs">
              {userData.name} - {userData.role}
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity onPress={logout}>
        <Ionicons name="exit-outline" color={"white"} size={24} />
      </TouchableOpacity>
    </View>
  );
};
