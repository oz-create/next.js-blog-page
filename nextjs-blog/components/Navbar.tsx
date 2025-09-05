"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'

export default function Navbar() {

    const pathname = usePathname()
    const links = [
        { href: "/", label: "Anasayfa" },
        { href: "/about", label: "Hakkında" },
    ];

  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="max-w-3xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <Link href="/">Next.js Blog</Link>
        </h1>
        <ul className="flex space-x-4">
          {
            links.map((link) => {
                const isActive = pathname == link.href;
                return(
                    <li key={link.href}>
                        <Link href={link.href}
                            className={`hover:underline ${isActive ? "text-yellow-400 font-semibold" : ""}`}>
                                {link.label}
                        </Link>
                    </li>
                )
            })
          }
        </ul>
      </nav>
    </header>
  )
}
