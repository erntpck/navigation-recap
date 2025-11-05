import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import {
  Ionicons,
  MaterialCommunityIcons,
  AntDesign,
  FontAwesome5,
  Feather,
} from '@expo/vector-icons';

const actions = [
  {
    id: '1',
    title: 'Send\nFunds',
    icon: 'send',
    bgColor: 'bg-blue-100',
    iconColor: '#3B82F6',
    iconComponent: Ionicons,
  },
  {
    id: '2',
    title: 'Browse\nPeople',
    icon: 'people',
    bgColor: 'bg-orange-100',
    iconColor: '#FB923C',
    iconComponent: Ionicons,
  },
  {
    id: '3',
    title: 'Get\nReports',
    icon: 'file-document-outline',
    bgColor: 'bg-yellow-100',
    iconColor: '#FBBF24',
    iconComponent: MaterialCommunityIcons,
  },
  {
    id: '4',
    title: 'Card\nSettings',
    icon: 'credit-card',
    bgColor: 'bg-green-100',
    iconColor: '#10B981',
    iconComponent: Feather,
  },
  {
    id: '5',
    title: 'Exchange',
    icon: 'exchange-alt',
    bgColor: 'bg-pink-100',
    iconColor: '#EC4899',
    iconComponent: FontAwesome5,
  },
  {
    id: '6',
    title: 'More',
    icon: 'appstore-o',
    bgColor: 'bg-purple-100',
    iconColor: '#A855F7',
    iconComponent: AntDesign,
  },
];

export default function QuickActions() {
  return (
    <View className="mt-8">
      <View className="mb-4 px-6">
        <Text className="text-base font-semibold text-gray-700">Quick Actions</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24 }}
        className="flex-row">
        {actions.map((action, index) => {
          const IconComponent = action.iconComponent;

          return (
            <TouchableOpacity
              key={action.id}
              className="mr-5 items-center"
              activeOpacity={0.7}
              style={{ marginRight: index === actions.length - 1 ? 24 : 20 }}>
              <View
                className={`h-16 w-16 rounded-2xl ${action.bgColor} mb-2 items-center justify-center`}>
                <IconComponent name={action.icon as any} size={28} color={action.iconColor} />
              </View>
              <Text className="text-center text-xs text-gray-600">{action.title}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View className="mt-4 flex-row justify-center px-6">
        <View className="flex-row space-x-1">
          {[0, 1].map((dot) => (
            <View
              key={dot}
              className={`h-1.5 rounded-full ${dot === 0 ? 'w-4 bg-purple-500' : 'w-1.5 bg-gray-300'}`}
            />
          ))}
        </View>
      </View>
    </View>
  );
}
