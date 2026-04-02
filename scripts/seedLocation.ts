import { db } from "../src/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

async function seedLocation() {
  const locRef = await addDoc(collection(db, "locations"), {
    name: "ADOB Records NYC",
    city: "New York",
    state: "NY",
    isActive: true,
    coordinates: {
      lat: 40.7128,
      lng: -74.0060
    }
  });

  console.log("📍 Location ID:", locRef.id);
}

seedLocation();
