import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Short guides on printing A4, a shaadi month, and a hisaab that survives a festival.",
};

export default function BlogPage() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Guides</h1>
        <p className="lede">Short, practical, and finished before the kettle boils.</p>
        <div className="guides" style={{ marginTop: 32 }}>
          {posts.map((post) => (
            <Link key={post.slug} className="guide" href={`/blog/${post.slug}`}>
              <h3>{post.title}</h3>
              <p>{post.dek}</p>
              <p>
                {post.date} · {post.minutes} min
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
