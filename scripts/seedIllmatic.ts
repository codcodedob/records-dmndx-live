import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"

export default async function RecordPage({ params }: { params: { id: string } }) {
  const id = params?.id

  if (!id) {
    return <div className="p-6 text-white">Invalid record ID</div>
  }

  const ref = doc(db, "products", id)
  const snap = await getDoc(ref)

  if (!snap.exists()) {
    return <div className="p-6 text-white">Record not found</div>
  }

  const record = snap.data()

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold">{record.name}</h1>

      <p className="text-gray-400">
        {Array.isArray(record.artists)
          ? record.artists.join(", ")
          : record.artists}
      </p>

      <p className="mt-2 text-lg font-bold">
        ${record.price}
      </p>
    </div>
  )
}