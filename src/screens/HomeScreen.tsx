import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useCallback } from "react";
import { Image } from "expo-image";
import EmployeeCard from "../components/EmployeeCard";
import { useEmployees } from "../hooks/useEmployees";
import { Employee, RootStackParamList } from "../types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ListRenderItem } from "react-native";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { data, loadMore, hasMore, isLoading, error } = useEmployees();

  const renderItem: ListRenderItem<Employee> = useCallback(
    ({ item }) => (
      <EmployeeCard
        item={item}
        onPress={() => navigation.navigate("Payslip", { employee: item })}
      />
    ),
    [navigation],
  );

  const keyExtractor = useCallback((item: Employee) => item.id, []);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white px-4 pt-6">
      {/* Logo */}
      <Image
        source={{ uri: "https://via.placeholder.com/100x100.png" }}
        style={{ width: 80, height: 80, alignSelf: "center" }}
        contentFit="contain"
      />

      {/* Add Employee Button */}
      <TouchableOpacity
        className="bg-blue-500 p-3 rounded-xl my-4 active:opacity-80"
        onPress={() => navigation.navigate("AddEmployee")}
      >
        <Text className="text-white text-center font-semibold">
          Add Employee
        </Text>
      </TouchableOpacity>

      {/* List */}
      <FlatList
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        onEndReached={() => {
          if (hasMore) loadMore();
        }}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={
          <Text className="text-center mt-10 text-gray-500">
            No employees yet
          </Text>
        }
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
