import { router } from "expo-router";
import { Image, Text, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { Button } from "../../components/Button";
import { InputController } from "../../components/InputController";
import { KeyboardContainer } from "../../components/KeyboardContainer";
import { SnackBar } from "../../components/SnackBar";
import { useLogin } from "./useLogin";
export const LoginView = () => {
  const { control, onSubmit, mutation, error, clearError } = useLogin();

  return (
    <KeyboardContainer>
      <View className="flex-1 bg-blue-light">
        <View className="flex-1 bg-white mt-14 rounded-s-[20px]">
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
                Acesse o portal
              </Text>
              <Text className="font-normal text-sm text-gray-300">
                Entre usando seu e-mail e senha cadastrados
              </Text>
            </View>
            <View className="my-8 gap-4">
              <InputController
                label="email"
                placeholder="exemplo@mail.com"
                control={control}
                name="email"
              />
              <InputController
                control={control}
                name="password"
                label="senha"
                placeholder="Digite sua senha"
                secureTextEntry
              />
            </View>
            <Button
              variant="primary"
              onPress={onSubmit}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? <ActivityIndicator /> : "Entrar"}
            </Button>
          </View>
          <View className="mx-6 p-6 border border-gray-500 gap-5 rounded-xl">
            <View>
              <Text className="font-bold text-xl text-gray-200">
                Ainda não tem uma conta?
              </Text>
              <Text className="font-normal text-sm text-gray-300">
                Cadastre agora mesmo
              </Text>
            </View>
            <Button
              variant="secondary"
              onPress={() => router.push("/register")}
            >
              Criar conta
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
