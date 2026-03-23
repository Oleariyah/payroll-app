import { View, Text, TouchableOpacity } from "react-native";
import { memo } from "react";

function EmployeeCard({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} className="bg-gray-100 p-4 rounded-xl mb-2">
      <Text className="font-bold">{item.name}</Text>
      <Text>₦{item.salary}</Text>
    </TouchableOpacity>
  );
}

export default memo(EmployeeCard);