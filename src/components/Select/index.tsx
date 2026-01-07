import { Ionicons } from "@expo/vector-icons";
import { Picker, PickerProps } from "@react-native-picker/picker";
import { Text, View } from "react-native";
import { SelectVariants, SelectVariantsProps } from "./select.variants";

export interface SelectProps extends PickerProps, SelectVariantsProps {
  label?: string;
  placeholder?: string;
  error?: string;
  options: any;
  onValueChange: (value: string) => void;
  value: string;
}

export const Select = ({
  label,
  value,
  error,
  options,
  onValueChange,
  placeholder,
}: SelectProps) => {
  const styles = SelectVariants({ isError: !!error });

  return (
    <View className={styles.container({})}>
      <Text className={styles.label()}>{label}</Text>

      <View className="border-b border-b-gray-500">
        <Picker selectedValue={value || ""} onValueChange={onValueChange}>
          <Picker.Item
            label={
              placeholder ? placeholder : "Selecione a categoria de atendimento"
            }
            value=""
            color="#858b99"
            style={{ fontSize: 14 }}
          />
          {options.map((item) => (
            <Picker.Item key={item.id} label={item.name} value={item.id} />
          ))}
        </Picker>
      </View>
      {error && (
        <Text className={styles.error()}>
          <Ionicons className="ml-2" name="alert-circle-outline" /> {error}
        </Text>
      )}
    </View>
  );
};
