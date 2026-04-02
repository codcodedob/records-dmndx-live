"use client"

import { auth } from "@/lib/firebase"
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "firebase/auth"
import { useEffect, useState } from "react"

export default function LoginButton() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser)
    return () => unsub()
  }, [])

  const login = async () => {
    const provider = new GoogleAuthProvider()
    await signInWithPopup(auth, provider)
  }

  const logout = async () => {
    await signOut(auth)
  }

  return (
    <div className="mb-4">
      {user ? (
        <button onClick={logout} className="border px-3 py-1">
          Logout
        </button>
      ) : (
        <button onClick={login} className="border px-3 py-1">
          Login
        </button>
      )}
    </div>
  )
}