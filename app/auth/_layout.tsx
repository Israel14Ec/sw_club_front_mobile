// app/auth/_layout.tsx
import { View, Text } from 'react-native';
import { Slot } from 'expo-router';
import {

} from "@/components/ui/card"
export default function AuthLayout() {
  return (
    <View className="flex-1 items-center justify-center" >
      {/* cabecera */}
      <View className="flex-row items-center gap-3 justify-center">
        <View className="bg-blue-600 p-1 h-12" />
        <Text className="text-5xl uppercase text-white">
          SW <Text className="text-blue-600">CLUB</Text>
        </Text>
      </View>

      <Text className="uppercase text-white/40 text-center text-xl mt-5">
        sistema de cronometraje profesional
      </Text>

      <View className=' px-5 py-10 w-full'>
        <Slot />
      </View>
    </View>
  );
}