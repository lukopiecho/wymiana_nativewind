import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function AddItemScreen() {
  const [name, setName] = useState('');
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-gray-100 p-4">
      <Text className="text-lg font-bold mb-2">Nazwa rzeczy:</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="np. książka, rower..."
        className="bg-white p-3 rounded-xl mb-4 border"
      />

      <TouchableOpacity
        className="bg-green-600 p-3 rounded-xl"
        onPress={() => {
          // tu w przyszłości dodasz logikę zapisu
          navigation.goBack();
        }}
      >
        <Text className="text-white text-lg font-bold text-center">Zapisz</Text>
      </TouchableOpacity>
    </View>
  );
}