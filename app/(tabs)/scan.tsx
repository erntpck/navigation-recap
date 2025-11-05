import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ScanScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-purple-50">
      <View className="flex-1 items-center justify-center p-6">
        <View className="absolute left-0 right-0 top-16 flex-row items-center justify-between px-6">
          <Text className="text-2xl font-bold text-purple-600">Quick Actions</Text>
          <TouchableOpacity
            onPress={() => router.back()}
            className="rounded-full bg-white p-2 shadow-sm">
            <Ionicons name="close" size={24} color="#7C3AED" />
          </TouchableOpacity>
        </View>

        <View className="w-full max-w-sm">
          <View className="flex-row flex-wrap justify-between">
            <TouchableOpacity
              className="mb-4 rounded-2xl bg-white p-6 shadow-sm"
              style={{ width: '48%' }}>
              <View className="mb-3 h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <Ionicons name="send" size={24} color="#3B82F6" />
              </View>
              <Text className="font-semibold text-gray-800">Send Money</Text>
              <Text className="mt-1 text-xs text-gray-500">Transfer funds</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="mb-4 rounded-2xl bg-white p-6 shadow-sm"
              style={{ width: '48%' }}>
              <View className="mb-3 h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <Ionicons name="arrow-down" size={24} color="#10B981" />
              </View>
              <Text className="font-semibold text-gray-800">Request</Text>
              <Text className="mt-1 text-xs text-gray-500">Ask for money</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="mb-4 rounded-2xl bg-white p-6 shadow-sm"
              style={{ width: '48%' }}>
              <View className="mb-3 h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                <Ionicons name="qr-code" size={24} color="#7C3AED" />
              </View>
              <Text className="font-semibold text-gray-800">Scan QR</Text>
              <Text className="mt-1 text-xs text-gray-500">Pay with code</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="mb-4 rounded-2xl bg-white p-6 shadow-sm"
              style={{ width: '48%' }}>
              <View className="mb-3 h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                <Ionicons name="card" size={24} color="#FB923C" />
              </View>
              <Text className="font-semibold text-gray-800">Add Card</Text>
              <Text className="mt-1 text-xs text-gray-500">New payment</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
