import posts from "@/data/posts.json";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="p-4 border rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold">
              <Link href={`/post/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="text-gray-600">{post.excerpt}</p>
            <span className="text-sm text-gray-400">{post.date}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
