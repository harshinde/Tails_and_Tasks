import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Story shelf",
  description: "Short stories with a child’s name on the cover. The first one is a night train to Nani’s.",
};

export default function StoriesPage() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Story shelf</h1>
        <p className="lede">One book, for now. A winter train, a mango, and their name on the cover.</p>
        <div className="bookcase" style={{ marginTop: 36 }}>
          <div className="books">
            <Link className="book" href="/stories/night-train">
              <small>A winter story</small>
              <strong>The Night Train</strong>
              <span>to Nani</span>
            </Link>
            <div className="book sage" aria-hidden="true">
              <small>On the shelf</small>
              <strong>Next season</strong>
            </div>
          </div>
          <div className="board" />
        </div>
      </div>
    </section>
  );
}
