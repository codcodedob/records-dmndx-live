import { db } from "@/lib/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"

type Product = {
  name?: string
  artists?: string[]
}

export async function createRequest(product: Product) {
  await addDoc(collection(db, "inventoryRequests"), {
    productName: product?.name || null,
    artist: product?.artists?.[0] || null,
    status: "pending",
    createdAt: serverTimestamp(),
  })
}