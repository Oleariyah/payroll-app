import { useState, useCallback } from "react";
import { View, TextInput, Text, TouchableOpacity, Alert } from "react-native";
import { useEmployeeStore } from "../store/useEmployeeStore";
import * as ImagePicker from "expo-image-picker";
import { Image } from "expo-image";
import { v4 as uuidv4 } from "uuid";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "AddEmployee">;

export default function AddEmployeeScreen({ navigation }: Props) {
  const [name, setName] = useState<string>("");
  const [salary, setSalary] = useState<string>("");
  const [image, setImage] = useState<string | null>(null);

  const { addEmployee } = useEmployeeStore();

  // ✅ pick image with error handling
  const pickImage = useCallback(async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.7,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick image");
    }
  }, []);

  // ✅ validation + safe submit
  const handleAdd = useCallback(async () => {
    if (!name.trim()) {
      Alert.alert("Validation", "Name is required");
      return;
    }

    if (!salary || isNaN(Number(salary))) {
      Alert.alert("Validation", "Enter a valid salary");
      return;
    }

    await addEmployee({
      id: uuidv4(),
      name: name.trim(),
      salary: Number(salary),
      image,
    });

    navigation.goBack();
  }, [name, salary, image, addEmployee, navigation]);

  return (
    <View className="flex-1 bg-white px-4 pt-6">
      {/* Name */}
      <TextInput
        placeholder="Employee Name"
        value={name}
        onChangeText={setName}
        className="border border-gray-300 p-3 rounded-xl mb-3"
      />

      {/* Salary */}
      <TextInput
        placeholder="Salary"
        value={salary}
        onChangeText={setSalary}
        keyboardType="numeric"
        className="border border-gray-300 p-3 rounded-xl mb-3"
      />

      {/* Image Picker */}
      <TouchableOpacity
        className="bg-gray-200 p-3 rounded-xl mb-3 items-center"
        onPress={pickImage}
      >
        <Text className="font-medium">Select Image</Text>
      </TouchableOpacity>

      {/* Preview */}
      {image && (
        <Image
          source={{ uri: image }}
          style={{ width: 80, height: 80, alignSelf: "center" }}
          contentFit="cover"
        />
      )}

      {/* Save Button */}
      <TouchableOpacity
        className="bg-green-500 p-3 rounded-xl mt-6 active:opacity-80"
        onPress={handleAdd}
      >
        <Text className="text-white text-center font-semibold">
          Save Employee
        </Text>
      </TouchableOpacity>
    </View>
  );
}
