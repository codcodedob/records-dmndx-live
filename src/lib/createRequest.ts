
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function createRequest(product) {
  await addDoc(collection(db, "inventoryRequests"), {
    productName: product.name,
    artist: product.artists?.[0],

    type: "PHYSICAL",
    isAlbum: true,

    status: "pending",

    createdAt: serverTimestamp()
  });
}
