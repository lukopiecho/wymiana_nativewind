import React from 'react';
import { View, Text } from 'react-native';

export default function ItemDetailScreen({ route }) {
  const { item } = route.params;

  return (
    <View className="flex-1 bg-gray-100 p-4">
      <Text className="text-2xl font-bold mb-2">{item.name}</Text>
      <Text className="text-gray-700">
        Tutaj możesz dodać opis rzeczy i dane kontaktowe.
      </Text>
    </View>
  );
}