import { View, FlatList, Dimensions } from 'react-native';
import CreditCard from './CreditCard';

const { width } = Dimensions.get('window');

const cards = [
  {
    id: '1',
    cardNumber: '•••• •••• •••• 1234',
    cardHolder: 'EREN TEPECIK',
    expiry: '04/34',
    balance: 280,
  },
  {
    id: '2',
    cardNumber: '•••• •••• •••• 5678',
    cardHolder: 'EREN TEPECIK',
    expiry: '08/28',
    balance: 1000000,
  },
];

export default function CreditCardSection() {
  return (
    <View className="mt-6">
      <FlatList
        data={cards}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={width - 48}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 24 }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ width: width - 48, marginRight: 16 }}>
            <CreditCard {...item} />
          </View>
        )}
      />
    </View>
  );
}
