import { View, Text } from 'react-native';

interface CreditCardProps {
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  balance: number;
}

export default function CreditCard({ cardNumber, cardHolder, expiry, balance }: CreditCardProps) {
  return (
    <View className="h-48 overflow-hidden rounded-2xl bg-purple-600 shadow-lg">
      <View className="relative flex-1 p-5">
        <View className="absolute inset-0 bg-purple-500 opacity-50" />
        <View className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-700" />

        <View className="mb-8">
          <Text className="text-2xl font-bold italic text-white">VISA</Text>
        </View>

        <View className="mb-4">
          <Text className="text-lg tracking-wider text-white">{cardNumber}</Text>
        </View>

        <View className="flex-row items-end justify-between">
          <View>
            <Text className="mb-1 text-xs text-white/70">Card Holder Name</Text>
            <Text className="font-medium text-white">{cardHolder}</Text>
          </View>
          <View className="items-end">
            <Text className="mb-1 text-xs text-white/70">Expiry Date</Text>
            <Text className="font-medium text-white">{expiry}</Text>
          </View>
        </View>

        <View className="absolute right-5 top-5 rounded-full bg-white/20 px-3 py-1">
          <Text className="text-sm font-bold text-white">${balance}</Text>
        </View>
      </View>
    </View>
  );
}
