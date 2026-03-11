import { Text, TouchableOpacity, View } from 'react-native';

export default function Index() {
  return (
    <View className="bg-black flex-1 justify-end">
      <View className="w-full h-[50%] justify-center items-center">
        <TouchableOpacity
          onPress={() => console.log(123)}
          className="border border-white"
        >
          <Text className="text-[95px] font-gost text-center text-white">
            {' '}
            HATE{' '}
          </Text>
        </TouchableOpacity>
      </View>
      <View className="justify-center items-center w-full h-[50%] bg-red-700 border-t-2 border-white">
        <TouchableOpacity
          onPress={() => console.log(123)}
          className="border border-pink-300 px-4 py-6"
        >
          <Text className="text-[50px] font-love text-center text-pink-300">
            {' '}
            LOVE{' '}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
