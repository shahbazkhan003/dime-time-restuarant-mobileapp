import { doc, setDoc } from "firebase/firestore";
import { db } from "../config/firebaseConfig"; 
import {slots} from "../store/restaurants";

const uploadData = async () => {
  try {
    for (let i = 0; i < slots.length; i++) {
      const restaurant = slots[i];
      const docRef = doc(db, "slot", `slot_${i + 1}`);
      await setDoc(docRef, restaurant);
    }
    console.log("done");
  } catch (error) {
    console.log("uploaded error", error); 
  }
};

export default uploadData;
