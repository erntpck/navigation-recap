import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AccountBalance() {
  return (
    <View className="mt-8 px-6">
      <TouchableOpacity className="mb-3 flex-row items-center">
        <View className="mr-2 h-8 w-8 items-center justify-center rounded-full bg-blue-100">
          <Text className="text-xs">🇺🇸</Text>
        </View>
        <Text className="mr-1 font-medium text-gray-700">USD</Text>
        <Ionicons name="chevron-down" size={16} color="#6B7280" />
      </TouchableOpacity>

      <View className="mb-4 flex-row items-baseline">
        <Text className="text-3xl font-bold text-gray-900">15402.01</Text>
      </View>

      <View className="mb-6 flex-row items-center">
        <Text className="text-sm text-gray-500">IBAN</Text>
        <Text className="ml-2 text-sm text-gray-700">LT32 •••• •••• •••• 1010</Text>
        <TouchableOpacity className="ml-2">
          <Ionicons name="copy-outline" size={16} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      <View className="rounded-xl bg-pink-50 p-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <View className="mr-2 h-8 w-8 items-center justify-center rounded-full bg-pink-100">
              <Text className="text-xs">🇺🇸</Text>
            </View>
            <Text className="font-medium text-gray-700">USD</Text>
          </View>
          <Text className="text-lg font-bold text-pink-500">15402.01</Text>
        </View>

        <View className="mt-3 border-t border-pink-100 pt-3">
          <View className="flex-row items-center justify-between">
            <Text className="text-sm text-gray-600">EUR</Text>
            <Text className="text-sm text-gray-700">€ 14,123.45</Text>
          </View>
          <View className="mt-2 flex-row items-center justify-between">
            <Text className="text-sm text-gray-600">GBP</Text>
            <Text className="text-sm text-gray-700">£ 12,234.89</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
