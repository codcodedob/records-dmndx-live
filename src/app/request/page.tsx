import { Suspense } from "react"
import RequestClient from "./RequestClient"

export default function Page() {
  return (
    <Suspense fallback={<div className="p-6 text-white">Loading...</div>}>
      <RequestClient />
    </Suspense>
  )
}