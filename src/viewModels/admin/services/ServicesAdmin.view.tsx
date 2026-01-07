import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../../..//components/Header";
import { ButtonIcon } from "../../../components/ButtonIcon";
import { ServiceInterface } from "../../../shared/interfaces/service";
import { useAdmin } from "../useAdmin";
import { ModalCreateService } from "./modalCreateService.view";

interface FlatItemServicesProps {
  item: ServiceInterface;
}

export const ServicesAdminView = () => {
  const {
    dataServices,
    isLoadingServices,
    setModalCreateService,
    modalCreateService,
    onSubmit,
    error,
    control,
  } = useAdmin();

  const FlatItemCall = ({ item }: FlatItemServicesProps) => {
    return (
      <View className="bg-white my-2 w-full rounded-xl p-3 border border-gray-500">
        <View className="flex-row items-start justify-between">
          <View>
            <View>
              <Text className="text-gray-100 font-bold text-xl">
                {item.name}
              </Text>
              <Text className="text-gray-200 font-normal text-sm">
                Valor: R$ {item.price}
              </Text>
            </View>
            <Text>STATUS: {item.active ? "ATIVO" : "INATIVO"}</Text>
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
                  Serviços
                </Text>
                <ButtonIcon
                  icon="add-outline"
                  variant="primary"
                  onPress={() => setModalCreateService((prev) => !prev)}
                />
              </View>
              {isLoadingServices ? (
                <ActivityIndicator />
              ) : (
                <FlatList
                  data={dataServices ? dataServices.services : []}
                  renderItem={FlatItemCall}
                  keyExtractor={(item) => item.id}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{ paddingBottom: 80 }}
                  ListEmptyComponent={() => (
                    <Text className="text-center font-bold text-base text-gray-300 pt-10">
                      Por enquanto não há nenhum Serviço
                    </Text>
                  )}
                />
              )}
            </View>
            {modalCreateService && (
              <View className="absolute inset-0 z-50 justify-center items-center">
                <View className="absolute inset-0 bg-gray-100/50" />
                <ModalCreateService
                  closeModal={() => setModalCreateService(false)}
                  onPress={onSubmit}
                  error={error}
                  control={control}
                />
              </View>
            )}
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};
