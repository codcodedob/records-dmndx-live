"use client"

import { useEffect, useState } from "react"
import { collection, query, where, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import Link from "next/link"
import LoginButton from "@/components/LoginButton"

export default function Home() {
  const [records, setRecords] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [results, setResults] = useState<any[]>([])
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    const load = async () => {
      const q = query(
        collection(db, "products"),
        where("isAlbum", "==", true),
        where("type", "==", "PHYSICAL")
      )

      const snap = await getDocs(q)

      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      setRecords(data)
    }

    load()
  }, [])

  const handleSearch = async () => {
    const filtered = records.filter((r: any) =>
      r.name?.toLowerCase().includes(search.toLowerCase()) ||
      (Array.isArray(r.artists)
        ? r.artists.join(" ").toLowerCase()
        : r.artists?.toLowerCase()
      )?.includes(search.toLowerCase())
    )

    setResults(filtered)
    setSearched(true)
  }

  const display = searched ? results : records

  return (
    <main className="p-6 text-white bg-black min-h-screen">
      <h1 className="text-3xl font-bold mb-6">ADOB SENSE Records</h1>

      <LoginButton />

      <div className="mb-6 space-x-2">
        <Link href="/scan" className="border px-3 py-1">Scan</Link>
        <Link href="/ingest" className="border px-3 py-1">Ingest</Link>
      </div>

      <div className="mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search records..."
          className="text-black px-3 py-2 mr-2"
        />

        <button onClick={handleSearch} className="bg-white text-black px-3 py-2">
          Search
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {display.map((record) => (
          <Link key={record.id} href={`/record/${record.id}`}>
            <div className="border p-4 bg-neutral-900">
              <img
                src={record.imageUrl || "https://via.placeholder.com/300"}
                className="w-full h-40 object-cover mb-2"
              />

              <h2>{record.name}</h2>

              <p>
                {Array.isArray(record.artists)
                  ? record.artists.join(", ")
                  : record.artists}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {searched && results.length === 0 && (
        <div className="mt-6">
          <p>No records found</p>

          <Link
            href={`/request?album=${encodeURIComponent(search)}`}
            className="bg-white text-black px-3 py-2"
          >
            Request "{search}"
          </Link>
        </div>
      )}
    </main>
  )
}