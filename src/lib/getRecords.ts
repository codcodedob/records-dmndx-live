import { db } from "./firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export async function getRecords() {
  const q = query(
    collection(db, "products"),
    where("isAlbum", "==", true),
    where("type", "==", "PHYSICAL")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}
