import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header() {
  return (
    <View className="flex-row items-center justify-between px-6 pt-4">
      <View className="flex-row items-center">
        <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-purple-100">
          <Text className="text-lg font-bold text-purple-600">F</Text>
        </View>
        <Text className="text-lg font-semibold text-gray-800">Fastfin</Text>
      </View>

      <View className="flex-row items-center gap-3">
        <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full bg-gray-100">
          <Ionicons name="notifications-outline" size={20} color="#6B7280" />
        </TouchableOpacity>
        <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full bg-purple-100">
          <Image
            source={require('@/assets/profile.jpeg')}
            className="h-8 w-8 rounded-full"
            resizeMode="cover"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
