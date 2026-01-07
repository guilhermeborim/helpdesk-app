import { Ionicons } from "@expo/vector-icons";
import { SectionList, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ActivityIndicator } from "react-native-paper";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ButtonIcon } from "../../../components/ButtonIcon";
import { Header } from "../../../components/Header";
import { TagStatus } from "../../../components/TagStatus";
import { CallInterface } from "../../../shared/interfaces/call";
import { useUserStore } from "../../../shared/store/auth";
import { useCallTech } from "./useCallTech";

interface FlatItemCallProps {
  item: CallInterface;
}
export const CallsTechView = () => {
  const {
    isLoading,
    CallsOpen,
    CallsInService,
    error,
    onSubmit,
    CallsFinished,
  } = useCallTech();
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
          {item.status !== "ENCERRADO" && (
            <ButtonIcon
              icon="checkmark-outline"
              variant="primary"
              text={open ? "Iniciar" : "Encerrar"}
              onPress={() => onSubmit(item)}
            />
          )}
        </View>
        <View className="flex-row items-center justify-between pt-4">
          <View>
            <Text className="font-bold text-base">10/10/2010</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="font-bold text-xs">R$ </Text>
            <Text className="font-normal text-xl">
              {item.servicePrice.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
          </View>
        </View>
        <View className="w-full h-[1px] bg-gray-500 my-4" />
        <View className="flex-row items-center justify-between">
          <Text className="font-bold text-sm text-gray-200">
            {userData.name}
          </Text>
          <View
            className={`rounded-full  ${
              open ? "bg-feedback-open/50" : "bg-feedback-progress/50"
            } p-1`}
          >
            <Ionicons
              name={open ? "information-circle-outline" : "sync-circle-outline"}
              color={open ? "#cc3d6a" : "#355ec5"}
              size={16}
            />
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
              <Text className="font-bold text-xl text-blue-dark">
                Meus chamados
              </Text>

              {isLoading ? (
                <ActivityIndicator />
              ) : (
                <SectionList
                  sections={[
                    {
                      title: "Em atendimento",
                      variant: "info",
                      data: CallsInService,
                    },
                    {
                      title: "Aberto",
                      variant: "new",
                      data: CallsOpen,
                    },
                    {
                      title: "Encerrado",
                      variant: "success",
                      data: CallsFinished,
                    },
                  ]}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => <FlatItemCall item={item} />}
                  renderSectionHeader={({ section }) => (
                    <View className="flex-row pt-4 pb-2">
                      <TagStatus
                        icon={
                          section.variant === "info"
                            ? "sync-circle-outline"
                            : "information-circle-outline"
                        }
                        variant={section.variant === "info" ? "info" : "new"}
                        text={section.title}
                      />
                    </View>
                  )}
                  contentContainerStyle={{ paddingBottom: 80 }}
                  showsVerticalScrollIndicator={false}
                  renderSectionFooter={({ section }) =>
                    section.data.length === 0 ? (
                      <Text className="text-center font-bold text-base text-gray-300 p-2">
                        Nenhum chamado por enquanto
                      </Text>
                    ) : null
                  }
                />
              )}
            </View>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};
