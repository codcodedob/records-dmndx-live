import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"

export default async function RecordPage({ params }: any) {
  // ✅ FIX: unwrap params (Next.js 16 requirement)
  const resolvedParams = await params
  const id = resolvedParams?.id

  if (!id || id === "undefined") {
    console.log("❌ BAD ID:", id)
    return <div className="p-6 text-white">Invalid record ID</div>
  }

  const ref = doc(db, "products", id)
  const snap = await getDoc(ref)

  if (!snap.exists()) {
    return <div className="p-6 text-white">Record not found</div>
  }

  const record = snap.data()

  return (
    <div className="p-6 text-white bg-black min-h-screen">
      <h1 className="text-2xl font-bold">{record.name}</h1>

      <p className="text-gray-400">
        {Array.isArray(record.artists)
          ? record.artists.join(", ")
          : record.artists}
      </p>

      <p className="mt-2">Genre: {record.genre}</p>
      <p>Year: {record.releaseYear}</p>

      <p className="mt-4 text-lg font-bold">
        ${record.price}
      </p>

      <div className="mt-6 space-x-2">
        <button className="bg-white text-black px-4 py-2 rounded">
          Request Delivery
        </button>

        <button className="border px-4 py-2 rounded">
          Pickup
        </button>
      </div>
    </div>
  )
}