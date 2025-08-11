import React, { Component } from "react";
import { Text, View, Image, ImageBackground, ScrollView, FlatList, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import logo from "../../assets/images/dinetimelogo.png";
import { BlurView } from "expo-blur";
import homebanner from "../../assets/images/homeBanner.png";
import { ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import { collection, getDocs, query } from "firebase/firestore";
import { db } from "../../config/firebaseConfig";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home(){
  const router = useRouter();
  const [restaurants, setRestaurants] = useState([])  

  const getRestaurants = async () => {
    const q = query(collection(db,"restaurants"));
    const res = await getDocs(q);

   res.forEach((item) => {
  setRestaurants((prev) => [...prev, item.data()]);
  });
  };
  useEffect(() => {
    getRestaurants();
  }, [])
  

    const renderItem = ({ item }) => (
      <TouchableOpacity onPress={() => router.push(`/restaurant/${item.name}`)} className="bg-[#5f5f5f] max-h-64 w-80 rounded-lg shadow-mg flex justify-center p-4 mx-4">
        <Image resizeMode="cover" source={{uri: item.image}} className="mt-2 h-28 mb-1 rounded-lg"/>
        <Text className="text-white text-lg font-semibold">{item.name}</Text>
        <Text className="text-white text-base">{item.address}</Text>
        <Text className="text-white text-base">
          Open - {item.opening} Close - {item.closing}</Text>
      </TouchableOpacity>
    )

    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#2b2b2b" }}>
        <View className="pt-2 flex items-center">
          <View className="bg-[#5f5f5f] w-11/12 rounded-lg shadow-lg justify-between items-center">
            <View className="flex flex-row items-center">
              <Text className="font-semibold text-white text-base">WELCOME TO </Text>
              <Image resizeMode="cover" source={logo} className="w-20 h-12" />
            </View>
          </View>
        </View>
        <ScrollView stickyHeaderIndices={[0]}>
          <ImageBackground
            source={homebanner}
            resizeMode="cover"
            className="my-4 w-full bg-[#2b2b2b] h-52 justify-center items-center"
          >
            <BlurView
              intensity={50}
              tint="dark"
              className="w-full p-2 justify-center items-center"
            >
              <Text className="text-white text-center text-2xl font-semibold">
                Dine with your loved ones
              </Text>
            </BlurView>
          </ImageBackground>
          <View className="flex flex-row items-center p-4 my-4">
            <Text className="text-white  m-2 text-3xl font-semibold">
              Special Discount %
            </Text>
          </View>
          {
    restaurants.length > 0 ? (
      <FlatList
        data={restaurants}
        renderItem={renderItem}
        horizontal
        contentContainerStyle={{ padding: 16 }}
        showsHorizontalScrollIndicator={false}
        scrollEnabled={true}
      />
    ) : (
      <ActivityIndicator animating color={"#f49b33"} />
    )
  }
  <View className="flex flex-row items-center p-4 my-4">
            <Text className="text-[#f49b33] m-2 text-3xl font-semibold">
              Our Resturant %
            </Text>
          </View>
          {
    restaurants.length > 0 ? (
      <FlatList
        data={restaurants}
        renderItem={renderItem}
        horizontal
        contentContainerStyle={{ padding: 16 }}
        showsHorizontalScrollIndicator={false}
        scrollEnabled={true}
      />
    ) : (
      <ActivityIndicator animating color={"#f49b33"} />
    )
  }
        </ScrollView>
      </SafeAreaView>
    ); 
}