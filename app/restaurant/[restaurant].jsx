import {
  View,
  Text,
  ScrollView,
  Dimensions,
  Image,
  FlatList,
  Linking,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../../config/firebaseConfig";
import Ionicons from "@expo/vector-icons/Ionicons";
import DatePicker from "../../components/restaurant/DatePicker";
import GuestPicker from "../../components/restaurant/GuestPicker"
import FindSlots from "../../components/restaurant/FindSlots";

export default function Restaurant() {
  const { restaurant } = useLocalSearchParams();
  const [currentIndex, setcurrentIndex] = useState(0);
  const [date, setDate] = useState(new Date());
  const [selectedNumber, setselectedNumber] = useState(2)
  const flatListRef = useRef(null);
  const windowWidth = Dimensions.get("window").width;

  const [restaurantData, setrestaurantData] = useState({});
  const [carouselData, setcarouselData] = useState([]);
  const [slotsData, setslotsData] = useState([]);
  const [selectedSlot, setselectedSlot] = useState(null);


  const handleNextImage = () => {
  const carouselLength = carouselData[0]?.images.length;

  if (currentIndex < carouselLength - 1) {
    const nextIndex = currentIndex + 1;
    setcurrentIndex(nextIndex);
    flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
  } else {
    setcurrentIndex(0);
    flatListRef.current.scrollToIndex({ index: 0, animated: true });
  }
};

  const handlePrevImage = () => {
  if (currentIndex > 0) {
    const prevIndex = currentIndex - 1;
    setcurrentIndex(prevIndex);
    flatListRef.current.scrollToIndex({ index: prevIndex, animated: true });
  } else {
    const carouselLength = carouselData[0]?.images.length;
    const prevIndex = carouselLength - 1;
    setcurrentIndex(prevIndex);
    flatListRef.current.scrollToIndex({ index: prevIndex, animated: true });
  }
};

  const carouselItem = ({ item }) => (
    <View style={{ width: windowWidth - 2 }} className="h-64 relative ">
      <View
        style={{
          position: "absolute",
          top: "50%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          borderRadius: 25,
          zIndex: 10,
          right: "6%",
        }}
        className="mr-1"
      >
        <Ionicons
          onPress={handleNextImage}
          name="arrow-forward"
          size={24}
          color="white"
          className="p-1"
        />
      </View>
      <View
        style={{
          position: "absolute",
          top: "50%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          borderRadius: 25,
          zIndex: 10,
          left: "3%",
        }}
        className="mr-1"
      >
        <Ionicons
          onPress={handlePrevImage}
          name="arrow-back"
          size={24}
          color="white"
          className="p-1"
        />
      </View>
      <View>
        <Image
          source={{ uri: item }}
          style={{
            opacity: 0.9,
            marginRight: 20,
            marginLeft: 8,
            borderRadius: 25,
          }}
          className="h-64"
        />
      </View>
      <View
        style={{
          position: "absolute",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
          left: "50%",
          transform: [{ translateX: -50 }],
          zIndex: 10,
          bottom: 15,
        }}
      >
        {carouselData[0].images?.map((_, i) => (
          <View
            key={i}
            className={`bg-white h-2 w-2 ${
              i == currentIndex && "h-3 w-3 bg-[#f49b33]" 
            } p-1 mx-1 rounded-full`}
          />
        ))}
      </View>
    </View>
  );
  const getRestaurantData = async () => {
    try {
      const restaurantQuery = query(
        collection(db, "restaurants"),
        where("name", "==", restaurant)
      );
      const restaurantSnapshot = await getDocs(restaurantQuery);

      if (restaurantSnapshot.empty) {
        console.log("No matching documents.");
        return;
      }

      for (const doc of restaurantSnapshot.docs) {
        const restaurantData = doc.data();
        setrestaurantData(restaurantData);

        const carouselQuery = query(
          collection(db, "carousel"),
          where("res_id", "==", doc.ref)
        );
        const carouselSnapshot = await getDocs(carouselQuery);
        const carouselImages = [];
        carouselSnapshot.forEach((carouselDoc) => {
          carouselImages.push(carouselDoc.data());
        });
        setcarouselData(carouselImages);

        const slotQuery = query(
          collection(db, "slot"),
          where("ref_id", "==", doc.ref)
        );
        const slotSnapshot = await getDocs(slotQuery);
        const slots = [];
        slotSnapshot.forEach((slotDoc) => {
          slots.push(slotDoc.data());
        });
        setslotsData(slots[0]?.slot);
      }
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  const handleLocation = async()=>{
    const url = "https://maps.app.goo.gl/YctiVnyKJq6UXNu1A"
    const supported = await Linking.canOpenURL(url);
    if(supported){
      await Linking.openURL(url)
    }else{
      console.log("Don't know hoe to open url",url);
      
    }
  }

  useEffect(() => {
    getRestaurantData();
  }, []);


  return (
    <SafeAreaView style={{ backgroundColor: "#2b2b2b" }}>
      <ScrollView className="h-full">
        <View className="my-2 p-2">
          <Text className="text-xl text-[#f49b33] p-4 font-semibold">
            {restaurant}
          </Text>
          <View className="border-b-2 border-[#f49b33]" />
        </View>
        <View className="h-64 max-w-[98%] ">
          <FlatList
            ref={flatListRef}
            data={carouselData[0]?.images}
            renderItem={carouselItem}
            scrollEnabled={false}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ borderRadius: 25 }}
          />
        </View>
        <View className="flex-1 flex-row mt-2 p-2">
          <Ionicons
          onPress={handlePrevImage}
          name="location-sharp"
          size={24}
          color="#f49b33"
          className="p-1"
        />
        <Text className="max-w-[75%] text-white">
          {restaurantData?.address} | {" "}
        <Text onPress={handleLocation} className="flex items-center mt-1 underline text-[#f49b33] font-semibold italic">
          Get Direction
        </Text>
        </Text>
        </View>  

        <View className="flex-1 flex-row ml-1.5 p-2">
          <Ionicons
          name="time"
          size={22}
          color="#f49b33"
        />
        <Text className="max-w-[75%] text-white mx-2 font-semibold">
          {restaurantData?.opening} - {restaurantData?.closing}
        </Text>
        </View>  
        <View className="flex-1 border m-2 p-2 border-[#f49b33] rounded-lg">
        <View className="flex-1 flex-row justify-end items-center m-2 p-2 ">
          <View className="flex-1 flex-row ">
            <Ionicons name="calendar" size={20} color="#f49b33"/>
            <Text className="text-white text-base mx-2">Select Booking Date:</Text>
          </View>
          <DatePicker date={date} setDate={setDate}/>
        </View>

        <View className="flex-1 flex-row bg-[#474747] rounded-lg justify-end items-center m-2 p-2 ">
          <View className="flex-1 flex-row ">
            <Ionicons name="people" size={20} color="#f49b33"/>
            <Text className="text-white text-base mx-2">Select number of guests:</Text>
          </View>
          <GuestPicker selectedNumber={selectedNumber} setselectedNumber={setselectedNumber}/>
        </View>
        </View>
        <View>
          <FindSlots
                     restaurant={restaurant}
                     date={date}
                     selectedNumber={selectedNumber}
                     slots={slotsData}
                     selectedSlot={selectedSlot}
                    setselectedSlot={setselectedSlot}/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
