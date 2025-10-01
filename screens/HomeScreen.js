import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();

  const items = [
    { id: '1', name: 'Rower górski' },
    { id: '2', name: 'Gitara akustyczna' },
  ];

  return (
    <View className="flex-1 bg-gray-100 p-4">
      <TouchableOpacity
        className="bg-indigo-600 p-3 rounded-xl mb-4"
        onPress={() => navigation.navigate('AddItem')}
      >
        <Text className="text-white text-lg font-bold text-center">+ Dodaj rzecz</Text>
      </TouchableOpacity>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="bg-white p-4 mb-3 rounded-xl shadow"
            onPress={() => navigation.navigate('ItemDetail', { item })}
          >
            <Text className="text-lg font-semibold">{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}