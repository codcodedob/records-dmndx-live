import { db } from "../src/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

async function seedInventory() {
  const invRef = await addDoc(collection(db, "inventory"), {
    productId: "PASTE_PRODUCT_ID",
    locationId: "PASTE_LOCATION_ID",
    companyId: "5qvL4mBKeF86y8DbFdLY",

    quantity: 3,
    price: 29.99,

    isAvailable: true
  });

  console.log("📦 Inventory ID:", invRef.id);
}

seedInventory();
