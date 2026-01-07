import { Control } from "react-hook-form";
import { Text, View } from "react-native";
import { Button } from "../../../components/Button";
import { ButtonIcon } from "../../../components/ButtonIcon";
import { InputController } from "../../../components/InputController";
import { TechFormData } from "./tech.scheme";

interface ModalCreateTechProps {
  closeModal: () => void;
  onPress: () => void;
  error?: string;
  control: Control<TechFormData>;
}

export const ModalCreateTech = ({
  closeModal,
  onPress,
  error,
  control,
}: ModalCreateTechProps) => {
  return (
    <View className="flex-1 items-center justify-center">
      <View className="bg-white rounded-xl px-7 py-7">
        <View className="flex-row items-center justify-between w-[90%] pb-5">
          <Text className="flex-1 font-bold text-base text-gray-200">
            Cadastro de Técnico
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
            placeholder="Nome do Técnico"
            label="nome"
          />
          <InputController
            control={control}
            name="email"
            placeholder="E-mail do Técnico"
            label="e-mail"
          />
          <InputController
            control={control}
            name="password"
            placeholder="Senha do Técnico"
            label="senha"
            secureTextEntry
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
