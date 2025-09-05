import posts from "@/data/posts.json";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: "Yazı bulunamadı | Next.js Blog",
      description: "Aradığınız yazı mevcut değil.",
    };
  }

  return {
    title: `${post.title} | Next.js Blog`,
    description: post.excerpt,
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    return notFound();
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <Link
        href="/"
        className="inline-flex items-center text-blue-600 hover:underline mb-6"
      >
        Geri dön
      </Link>

      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <span className="text-sm text-gray-400">{post.date}</span>
      <article className="mt-4 text-lg leading-relaxed">{post.content}</article>
    </main>
  );
}
