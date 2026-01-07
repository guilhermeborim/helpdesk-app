import { router } from "expo-router";
import { Controller } from "react-hook-form";
import { ActivityIndicator, Image, Text, View } from "react-native";
import { Button } from "../../components/Button";
import { InputController } from "../../components/InputController";
import { KeyboardContainer } from "../../components/KeyboardContainer";
import { Select } from "../../components/Select";
import { SnackBar } from "../../components/SnackBar";
import { useRegister } from "./useRegister";

export const RegisterView = () => {
  const { control, onSubmit, mutation, error, clearError } = useRegister();

  return (
    <KeyboardContainer>
      <View className="flex-1 bg-blue-light">
        <View className="flex-1 bg-white mt-14 pb-14 rounded-s-[20px]">
          <View className="flex-row items-center justify-center mt-8 mb-6 gap-3">
            <Image
              source={require("../../assets/Logo.png")}
              height={40}
              width={40}
            />
            <Text className="text-blue-dark font-bold text-2xl">HelpDesk</Text>
          </View>
          <View className="mx-6 p-6 border border-gray-500 mb-3 rounded-xl">
            <View>
              <Text className="font-bold text-xl text-gray-200">
                Crie sua conta
              </Text>
              <Text className="font-normal text-sm text-gray-300">
                Informe seu nome, e-mail e senha
              </Text>
            </View>
            <View className="my-8 gap-4">
              <InputController
                label="nome"
                placeholder="Digite o nome completo"
                control={control}
                name="name"
              />
              <InputController
                label="email"
                placeholder="exemplo@mail.com"
                control={control}
                name="email"
              />
              <InputController
                label="senha"
                placeholder="Digite sua senha"
                control={control}
                name="password"
                secureTextEntry
              />
              <Controller
                control={control}
                name="role"
                render={({ field, fieldState }) => (
                  <Select
                    label="perfil"
                    options={[
                      {
                        id: "ADMIN",
                        name: "ADMIN",
                      },
                      {
                        id: "TECNICO",
                        name: "TECNICO",
                      },
                      {
                        id: "CLIENTE",
                        name: "CLIENTE",
                      },
                    ]}
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value);
                    }}
                    error={fieldState.error?.message}
                    placeholder="Selecione o perfil desta conta"
                  />
                )}
              />
            </View>
            <Button
              variant="primary"
              onPress={onSubmit}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? <ActivityIndicator /> : "Cadastrar"}
            </Button>
          </View>
          <View className="mx-6 p-6 border border-gray-500 gap-5 rounded-xl">
            <View>
              <Text className="font-bold text-xl text-gray-200">
                Já tem uma conta?
              </Text>
              <Text className="font-normal text-sm text-gray-300">
                Entre agora mesmo
              </Text>
            </View>
            <Button variant="secondary" onPress={() => router.push("/login")}>
              Acessar conta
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
