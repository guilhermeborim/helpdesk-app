import { ListRenderItem, Text, View } from "react-native";
import { FlatList, GestureHandlerRootView } from "react-native-gesture-handler";
import { ActivityIndicator } from "react-native-paper";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../../../components/Header";
import { SwipeableComponent } from "../../../components/Swipeable";
import { ActionsSwipeable } from "../../../components/Swipeable/actions";
import { CallInterface } from "../../../shared/interfaces/call";
import { useCall } from "./useCall";

export const CallView = () => {
  const { data, isLoading, ACTIONS } = useCall();

  const FlatItemCall: ListRenderItem<CallInterface> = ({ item }) => (
    <SwipeableComponent
      actions={() =>
        item.status !== "ENCERRADO" && (
          <ActionsSwipeable actions={ACTIONS} callId={item.id} />
        )
      }
    >
      <View className="w-full bg-gray-500/50 my-2 rounded-xl p-3">
        <View className="flex-row items-center justify-between pb-4">
          <Text className="text-gray-100 font-bold text-xl">{item.name}</Text>
          <View className="flex-row items-center">
            <Text className="font-bold text-base">Status: </Text>
            <Text className="font-normal text-sm text-gray-200">
              {item.status}
            </Text>
          </View>
        </View>
        <View>
          <Text className="text-gray-200 font-normal text-sm">
            {item.description}
          </Text>
        </View>
        <View className="flex-row items-center justify-between pt-4">
          <View className="flex-row items-center">
            <Text className="font-bold text-base">Técnico: </Text>
            <Text className="font-normal text-sm text-gray-200">
              {item.technician.name}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Text className="font-bold text-base">Valor: </Text>
            <Text className="font-bold text-xs">R$ </Text>
            <Text className="text-gray-200 font-normal text-sm">
              {item.servicePrice.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
          </View>
        </View>
      </View>
    </SwipeableComponent>
  );

  return (
    <GestureHandlerRootView className="flex-1">
      <SafeAreaProvider>
        <SafeAreaView className="flex-1 mt-0 p-0" edges={[]}>
          <View className="flex-1 bg-gray-100">
            <Header />

            <View className="flex-1 bg-white rounded-s-[20px] px-6 pt-7">
              <Text className="font-bold text-xl text-blue-dark">
                Meus chamados
              </Text>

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
                      Voce ainda não tem nenhum chamado em aberto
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
