import { useRouter } from "expo-router";
import { Text, View, ScrollView, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import logo from "../assets/images/dinetimelogo.png";
import entryimage from "../assets/images/Frame.png"
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function Index() {
  const router = useRouter();

  const handleGuest =  ()=>{
    // const userEmail = await AsyncStorage.getItem("isGuest","true");
    router.push("/home")
  }

  return (
    <SafeAreaView className="bg-[#2b2b2b]">
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="m-2 flex justify-center items-center">
          <Image source={logo} style={{ height: 250, width: 250 }} />
          <View className="w-2/3">
            <TouchableOpacity
              onPress={() => router.push("/signup")}
              className="p-2 my-2 bg-[#f49b33] rounded-md"
            >
              <Text className="text-xl font-semibold text-center text-black">
                Sign Up
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleGuest}
              className="p-2 my-2 border-[#f49b33] border-2 rounded-md"
            >
              <Text className="text-xl font-semibold text-center text-[#f49b33] ">
                Guest User
              </Text>
            </TouchableOpacity>
          </View>
          <View className="flex-row items-center justify-center my-4">
            <View className="border-b-2 border-[#f49b33] w-24" />
            <Text className="text-white mx-2 font-semibold">or</Text>
            <View className="border-b-2 border-[#f49b33] w-24" />
          </View>
          <TouchableOpacity onPress={() => router.push("/signin")} className="flex flex-row justify-center items-center">
            <Text className="text-white font-semibold">Already a User?</Text>
            <Text className="text-xl ml-1 font-semibold underline text-center text-[#f49b33]">Sign In</Text>
          </TouchableOpacity>
        </View>
        <View className="flex-1">
          <Image source={entryimage} className="w-full h-full" resizeMode="contain"/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
