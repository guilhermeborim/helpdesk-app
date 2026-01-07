import { Controller } from "react-hook-form";
import { Text, View } from "react-native";
import { Button } from "../../../components/Button";
import { Header } from "../../../components/Header";
import { InputController } from "../../../components/InputController";
import { KeyboardContainer } from "../../../components/KeyboardContainer";
import { Select } from "../../../components/Select";
import { SnackBar } from "../../../components/SnackBar";
import { useCall } from "./useCall";

export const CreateCallView = () => {
  const {
    control,
    onSubmit,
    dataService,
    setSelectedCategory,
    filterCategory,
    clearError,
    error,
  } = useCall();

  return (
    <KeyboardContainer>
      <View className="flex-1 bg-gray-100">
        <Header />
        <View className="flex-1 bg-white rounded-s-[20px] px-6 pt-7">
          <Text className="font-bold text-xl text-blue-dark pb-4">
            Novo chamado
          </Text>
          <View className=" p-6 border border-gray-500 mb-3 rounded-xl">
            <View>
              <Text className="font-bold text-xl text-gray-200">
                Informações
              </Text>
              <Text className="font-normal text-sm text-gray-300">
                Configure o título e a categoria do atendimento para o seu novo
                chamado
              </Text>
            </View>
            <View className="my-8 gap-4">
              <InputController
                control={control}
                name="name"
                label="título"
                placeholder="Digite um título para o chamado"
              />
              <InputController
                control={control}
                name="description"
                label="descrição"
                placeholder="Descreva o que está acontecendo"
                editable
                multiline
                numberOfLines={4}
              />
              <Controller
                control={control}
                name="serviceId"
                render={({ field, fieldState }) => (
                  <Select
                    label="categoria"
                    options={dataService ? dataService.services : []}
                    value={field.value}
                    onValueChange={(value) => {
                      if (!value) {
                        setSelectedCategory("");
                        return;
                      }
                      field.onChange(value);
                      setSelectedCategory(value);
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </View>
          </View>
          <View className=" p-6 border border-gray-500 gap-5 rounded-xl">
            <View>
              <Text className="font-bold text-xl text-gray-200">Resumo</Text>
              <Text className="font-normal text-sm text-gray-300">
                Valores e detalhes
              </Text>
            </View>
            <View>
              <Text className="font-bold text-xs text-gray-400">
                Categoria de serviço
              </Text>
              <Text className="font-normal text-sm text-gray-200">
                {filterCategory && filterCategory.name}
              </Text>
            </View>
            <View>
              <Text className="font-bold text-xs text-gray-400">
                Custo inicial
              </Text>
              <View className="flex-row items-center">
                <Text className="font-bold text-xs">R$ </Text>
                <Text className="text-gray-200 font-bold text-xl">
                  {filterCategory
                    ? filterCategory.price.toLocaleString("pt-BR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })
                    : "0,00"}
                </Text>
              </View>
            </View>
            <Text className="text-gray-300 font-normal text-xs">
              O chamado será automaticamente atribuído a um técnico disponível
            </Text>
            <Button variant="primary" onPress={onSubmit}>
              Criar chamado
            </Button>
          </View>
          {error && (
            <SnackBar visible={!!error} label="Fechar" onClose={clearError}>
              {error.message}
            </SnackBar>
          )}
        </View>
      </View>
    </KeyboardContainer>
  );
};
