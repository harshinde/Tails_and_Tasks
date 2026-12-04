import type { Metadata } from "next";
import { questions } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Good questions",
  description: "A4, xerox shops, UPI, Hindi names, and what this preview will and will not charge you.",
};

export default function FaqPage() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Good questions</h1>
        <div className="faq" style={{ marginTop: 28 }}>
          {questions.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <div>
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
