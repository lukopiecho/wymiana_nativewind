import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function LoginScreen() {
  return (
    <LinearGradient
      colors={["#4facfe", "#43e97b"]} // niebieski → zielony
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="flex-1 items-center justify-center px-6"
    >
      {/* Logo */}
      <Image
        source={require("../assets/logo.png")} // wrzuć swoje logo do /assets/logo.png
        className="w-28 h-28 mb-6"
        resizeMode="contain"
      />

      {/* Hasło */}
      <Text className="text-3xl font-bold text-center text-white mb-2">
        Wymieniaj, pożyczaj, oddawaj
      </Text>
      <Text className="text-white/80 mb-10 text-center">
        w swojej okolicy
      </Text>

      {/* E-mail */}
      <TouchableOpacity className="w-full bg-white/90 py-3 rounded-xl mb-4">
        <Text className="text-center text-gray-800 font-medium">Zaloguj się e-mailem</Text>
      </TouchableOpacity>

      {/* Google */}
      <TouchableOpacity className="w-full flex-row items-center justify-center bg-white py-3 rounded-xl mb-4 shadow">
        <Image
          source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" }}
          className="w-5 h-5 mr-2"
        />
        <Text className="text-center text-gray-800 font-medium">Kontynuuj z Google</Text>
      </TouchableOpacity>

      {/* Facebook */}
      <TouchableOpacity className="w-full flex-row items-center justify-center bg-blue-600 py-3 rounded-xl shadow">
        <Image
          source={{ uri: "https://upload.wikimedia.org/commons/1/1b/Facebook_icon.svg" }}
          className="w-5 h-5 mr-2"
          tintColor="white"
        />
        <Text className="text-center text-white font-medium">Kontynuuj z Facebook</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}