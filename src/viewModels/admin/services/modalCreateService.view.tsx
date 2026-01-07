import { Control } from "react-hook-form";
import { Text, View } from "react-native";
import { Button } from "../../../components/Button";
import { ButtonIcon } from "../../../components/ButtonIcon";
import { InputController } from "../../../components/InputController";
import { ServiceFormData } from "./Service.scheme";

interface ModalCreateServiceProps {
  closeModal: () => void;
  onPress: () => void;
  error?: string;
  control: Control<ServiceFormData>;
}

export const ModalCreateService = ({
  closeModal,
  onPress,
  error,
  control,
}: ModalCreateServiceProps) => {
  return (
    <View className="flex-1 items-center justify-center">
      <View className="bg-white rounded-xl px-7 py-7">
        <View className="flex-row items-center justify-between w-[90%] pb-5">
          <Text className="flex-1 font-bold text-base text-gray-200">
            Cadastro de Serviço
          </Text>
          <ButtonIcon
            icon="close-outline"
            variant="secondary"
            onPress={closeModal}
          />
        </View>
        <View className="gap-4">
          <InputController
            control={control}
            name="name"
            placeholder="Nome do serviço"
            label="título"
          />
          <InputController
            control={control}
            name="price"
            placeholder="0,00"
            label="preço"
            keyboardType="numeric"
          />
        </View>
        <View className="pt-6 gap-2">
          <Button variant="primary" onPress={onPress}>
            Salvar
          </Button>
          {error && <Text>{error}</Text>}
        </View>
      </View>
    </View>
  );
};
