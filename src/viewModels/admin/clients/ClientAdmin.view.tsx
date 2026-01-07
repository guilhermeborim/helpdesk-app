import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../../../components/Header";
import { UserInterface } from "../../../shared/interfaces/user";
import { useAdmin } from "../useAdmin";

interface FlatItemClientsProps {
  item: UserInterface;
}
export const ClientsAdminView = () => {
  const { dataClients, isLoadingClients } = useAdmin();

  const FlatItemCall = ({ item }: FlatItemClientsProps) => {
    return (
      <View className="bg-white my-2 w-full rounded-xl p-3 border border-gray-500">
        <View className="flex-row items-start justify-between">
          <View>
            <Text className="text-gray-100 font-bold text-xl">{item.name}</Text>
            <View className="w-64">
              <Text className="text-gray-200 font-normal text-sm">
                {item.email}
              </Text>
            </View>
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
              <View className="flex-row items-center justify-between">
                <Text className="font-bold text-xl text-blue-dark">
                  Clientes
                </Text>
              </View>
              {isLoadingClients ? (
                <ActivityIndicator />
              ) : (
                <FlatList
                  data={dataClients ? dataClients.user : []}
                  renderItem={FlatItemCall}
                  keyExtractor={(item) => item.id}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{ paddingBottom: 80 }}
                  ListEmptyComponent={() => (
                    <Text className="text-center font-bold text-base text-gray-300 pt-10">
                      Por enquanto não há nenhum Cliente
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
