import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { addDoc, collection } from "firebase/firestore";
import { Formik } from "formik";
import { useState } from "react";
import { Modal, Text, TextInput, TouchableOpacity, View, Alert } from "react-native";
import { db } from "../../config/firebaseConfig";
import validationSchema from "../../utils/guestFormSchema";

const FindSlots = ({ date, selectedNumber, slots, selectedSlot, setselectedSlot, restaurant }) => {
  const [slotsVisible, setSlotsVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  const handlePress = () => {
    setSlotsVisible(!slotsVisible);
  };

  const handleBooking = async () => {
    if (!selectedSlot) {
      Alert.alert("Please select a slot before booking.");
      return;
    }

    const userEmail = await AsyncStorage.getItem("userEmail");
    const guestStatus = await AsyncStorage.getItem("isGuest");

    if (userEmail) {
      try {
        await addDoc(collection(db, "bookings"), {
          email: userEmail,
          slot: selectedSlot,
          date: date.toISOString(),
          guests: selectedNumber,
          restaurant,
        });
        Alert.alert("Booking successful!");
      } catch (error) {
        console.log(error);
        Alert.alert("Error while booking. Please try again.");
      }
    } else if (guestStatus === "true") {
      setFormVisible(true);
      setModalVisible(true);
    } else {
      Alert.alert("Please log in or continue as guest to book.");
    }
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleSlotPress = (slot) => {
    setselectedSlot(prev => (prev === slot ? null : slot));
  };

  const handleFormSubmit = async (values) => {
    try {
      await addDoc(collection(db, "bookings"), {
        ...values,
        slot: selectedSlot,
        date: date.toISOString(),
        guests: selectedNumber,
        restaurant,
      });
      Alert.alert("Booking successful!");
      setModalVisible(false);
    } catch (error) {
      console.log(error);
      Alert.alert("Error while booking. Please try again.");
    }
  };

  return (
    <View className="flex-1">
      <View className={`flex ${selectedSlot ? "flex-row" : ""}`}>
        <View className={`${selectedSlot ? "flex-1" : ""}`}>
          <TouchableOpacity onPress={handlePress}>
            <Text className="text-center text-lg font-semibold bg-[#f49b33] p-2 my-3 mx-2 rounded-lg">
              Find Slots
            </Text>
          </TouchableOpacity>
        </View>
        {selectedSlot && (
          <View className="flex-1">
            <TouchableOpacity onPress={handleBooking}>
              <Text className="text-center text-white text-lg font-semibold bg-[#f49b33] p-2 my-3 mx-2 rounded-lg">
                Book Slot
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {slotsVisible && (
        <View className="flex-wrap flex-row mx-2 p-2 bg-[#474747] rounded-lg">
          {slots.map((slot, index) => {
            const isSelected = selectedSlot === slot;
            const isDisabled = selectedSlot && !isSelected;
            return (
              <TouchableOpacity
                key={index}
                className={`m-2 p-4 bg-[#f49b33] rounded-lg items-center justify-center ${isDisabled ? "opacity-50" : ""}`}
                onPress={() => handleSlotPress(slot)}
                disabled={isDisabled}
              >
                <Text className="text-white font-bold">{slot}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <Modal visible={modalVisible} transparent animationType="slide">
        <View className="flex-1 bg-[#00000080] justify-end">
          <View className="bg-[#474747] mx-4 rounded-t-lg p-4 pb-6">
            {formVisible && (
              <Formik
                initialValues={{ fullName: "", phoneNumber: "" }}
                validationSchema={validationSchema}
                onSubmit={handleFormSubmit}
              >
                {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                  <View className="w-full">
                    <Ionicons
                      name="close-sharp"
                      size={30}
                      color={"#f49b33"}
                      onPress={handleCloseModal}
                    />
                    <Text className="text-[#f49b33] mt-4 mb-2">Name</Text>
                    <TextInput
                      className="h-10 border border-white text-white rounded px-2"
                      onChangeText={handleChange("fullName")}
                      value={values.fullName}
                      onBlur={handleBlur("fullName")}
                    />
                    {touched.fullName && errors.fullName && (
                      <Text className="text-red-500 text-xs mb-2">{errors.fullName}</Text>
                    )}

                    <Text className="text-[#f49b33] mt-4 mb-2">Phone Number</Text>
                    <TextInput
                      className="h-10 border border-white text-white rounded px-2"
                      onChangeText={handleChange("phoneNumber")}
                      value={values.phoneNumber}
                      onBlur={handleBlur("phoneNumber")}
                      keyboardType="phone-pad"
                    />
                    {touched.phoneNumber && errors.phoneNumber && (
                      <Text className="text-red-500 text-xs mb-2">{errors.phoneNumber}</Text>
                    )}

                    <TouchableOpacity
                      onPress={handleSubmit}
                      className="p-2 my-2 bg-[#f49b33] rounded-lg mt-10"
                    >
                      <Text className="text-lg font-semibold text-center">Submit</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </Formik>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default FindSlots;
