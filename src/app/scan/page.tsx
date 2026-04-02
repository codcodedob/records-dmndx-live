"use client"

import { useEffect, useRef, useState } from "react"
import { Html5Qrcode } from "html5-qrcode"

export default function ScanPage() {
  const scannerRef = useRef<any>(null)
  const [barcode, setBarcode] = useState("")

  useEffect(() => {
    const scanner = new Html5Qrcode("reader")
    scannerRef.current = scanner

    scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      async (decodedText) => {
        setBarcode(decodedText)
        try {
          await scanner.stop()
        } catch {}
      },
      () => {}
    )

    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {})
      }
    }
  }, [])

  return (
    <div className="p-6 text-white bg-black min-h-screen">
      <h1>Scan Barcode</h1>

      <div id="reader" className="w-full max-w-sm" />

      {barcode && <p>UPC: {barcode}</p>}
    </div>
  )
}