"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"
import { db } from "@/lib/firebase"

export default function RequestClient() {
  const params = useSearchParams()

  const [album, setAlbum] = useState("")
  const [artist, setArtist] = useState("")

  useEffect(() => {
    const a = params.get("album")
    if (a) setAlbum(a)
  }, [params])

  const submit = async () => {
    await addDoc(collection(db, "inventoryRequests"), {
      albumName: album,
      artist,
      status: "pending",
      createdAt: serverTimestamp(),
    })

    alert("Request submitted")
  }

  return (
    <div className="p-6 text-white bg-black min-h-screen">
      <h1>Request Album</h1>

      <input
        value={album}
        onChange={(e) => setAlbum(e.target.value)}
        placeholder="Album"
        className="text-black block mb-2"
      />

      <input
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
        placeholder="Artist"
        className="text-black block mb-2"
      />

      <button onClick={submit} className="bg-white text-black px-3 py-2">
        Submit
      </button>
    </div>
  )
}