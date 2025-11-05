import { View, Text, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../../components/Header';
import CreditCardSection from '@/components/CreditCardSection';
import AccountBalance from '@/components/AccountBalance';
import QuickActions from '@/components/QuickActions';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}>
        <Header />

        <View className="mb-2 mt-4 px-6">
          <Text className="text-center text-xs uppercase tracking-wider text-gray-500">
            Spacing Guidelines
          </Text>
          <Text className="mt-2 text-center text-2xl font-bold">
            <Text className="text-purple-500">Fintech App </Text>
            <Text className="text-orange-400">Home</Text>
          </Text>
        </View>

        <CreditCardSection />

        <AccountBalance />

        <QuickActions />
      </ScrollView>
    </SafeAreaView>
  );
}
