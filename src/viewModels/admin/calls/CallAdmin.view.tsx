import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ButtonIcon } from "../../../components/ButtonIcon";
import { Header } from "../../../components/Header";
import { CallInterface } from "../../../shared/interfaces/call";
import { useUserStore } from "../../../shared/store/auth";
import { useAdmin } from "../useAdmin";

interface FlatItemCallProps {
  item: CallInterface;
}
export const CallsAdminView = () => {
  const { isLoading, data } = useAdmin();
  const { userData } = useUserStore();

  const FlatItemCall = ({ item }: FlatItemCallProps) => {
    const open = item.status === "ABERTO";
    return (
      <View className="bg-white my-2 w-full rounded-xl p-3 border border-gray-500">
        <View className="flex-row items-start justify-between">
          <View>
            <Text className="text-gray-100 font-bold text-xl">{item.name}</Text>
            <View className="w-64">
              <Text className="text-gray-200 font-normal text-sm">
                {item.description}
              </Text>
            </View>
          </View>
          <ButtonIcon
            icon={open ? "information-circle-outline" : "sync-circle-outline"}
            variant="secondary"
            text={open ? "Aberto" : "Em andamento"}
            disabled
          />
        </View>
        <View className="flex-row items-center justify-between pt-4">
          <View className="flex-row items-end">
            <Text className="font-bold text-sm text-gray-200">Técnico: </Text>
            <Text className="font-normal text-sm text-gray-200">
              {item.technician.name}
            </Text>
          </View>
          <View className="flex-row items-end">
            <Text className="font-bold text-sm text-gray-200">Cliente: </Text>
            <Text className="font-normal text-sm text-gray-200">
              {item.client.name}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <GestureHandlerRootView className="flex-1">
      <SafeAreaProvider>
        <SafeAreaView className="flex-1 mt-0 p-0" edges={[]}>
          <View className="flex-1 bg-gray-100">
            <Header />

            <View className="flex-1 bg-white rounded-s-[20px] px-6 pt-7">
              <Text className="font-bold text-xl text-blue-dark">Chamados</Text>

              {isLoading ? (
                <ActivityIndicator />
              ) : (
                <FlatList
                  data={data ? data.calls : []}
                  renderItem={FlatItemCall}
                  keyExtractor={(item) => item.id}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{ paddingBottom: 80 }}
                  ListEmptyComponent={() => (
                    <Text className="text-center font-bold text-base text-gray-300 pt-10">
                      Por enquanto não há nenhum chamado
                    </Text>
                  )}
                />
              )}
            </View>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};
