import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-center p-4 text-sm text-gray-500">
      © {new Date().getFullYear()} Next.js Blog – Tüm hakları saklıdır.
    </footer>
  )
}
