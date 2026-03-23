import { View, Text } from "react-native";
import { Image } from "expo-image";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";
import { calculateTax, calculateNetSalary } from "../utils/payroll";

type Props = NativeStackScreenProps<RootStackParamList, "Payslip">;

export default function PayslipScreen({ route }: Props) {
  const { employee } = route.params;

  const tax = calculateTax(employee.salary);
  const net = calculateNetSalary(employee.salary);

  const formatCurrency = (value: number) => `₦${value.toLocaleString()}`;

  return (
    <View className="flex-1 bg-white px-4 pt-6">
      {/* Profile */}
      <View className="items-center mb-6">
        {employee.image ? (
          <Image
            source={{ uri: employee.image }}
            style={{ width: 80, height: 80, borderRadius: 40 }}
            contentFit="cover"
          />
        ) : (
          <View className="w-20 h-20 rounded-full bg-gray-300 items-center justify-center">
            <Text className="text-xl font-bold">{employee.name.charAt(0)}</Text>
          </View>
        )}

        <Text className="text-xl font-bold mt-2">{employee.name}</Text>
      </View>

      {/* Salary Card */}
      <View className="bg-gray-100 p-4 rounded-2xl">
        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">Gross Salary</Text>
          <Text className="font-semibold">
            {formatCurrency(employee.salary)}
          </Text>
        </View>

        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-600">Tax (10%)</Text>
          <Text className="text-red-500">- {formatCurrency(tax)}</Text>
        </View>

        <View className="border-t border-gray-300 my-2" />

        <View className="flex-row justify-between">
          <Text className="font-bold">Net Salary</Text>
          <Text className="font-bold text-green-600">
            {formatCurrency(net)}
          </Text>
        </View>
      </View>
    </View>
  );
}
