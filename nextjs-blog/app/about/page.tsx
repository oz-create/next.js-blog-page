import React from 'react'

export const metadata = {
  title: "Hakkında | Next.js Blog",
  description: "Bu blog Next.js öğrenmek için yapılmıştır.",
};

function AboutPage() {
  return (
   <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Hakkında</h1>
      <p>
        Bu basit blog uygulaması Next.js 14 ve App Router kullanılarak
        geliştirilmiştir. Amacımız Next.js’i öğrenirken pratik yapmaktır.
      </p>
    </main>
  )
}

export default AboutPage