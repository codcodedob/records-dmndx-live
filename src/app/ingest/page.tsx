"use client"

import { useEffect, useState } from "react"
import { auth } from "@/lib/firebase"

export default function IngestPage() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(setUser)
    return () => unsub()
  }, [])

  if (!user) {
    return (
      <div className="p-6 text-white bg-black min-h-screen">
        <p>Please login to ingest inventory</p>
      </div>
    )
  }

  return (
    <div className="p-6 text-white bg-black min-h-screen">
      <h1>Ingest Dashboard</h1>
    </div>
  )
}