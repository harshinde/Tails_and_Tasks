import Link from "next/link";
import { Header } from "@/components/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="page">
        <div className="wrap prose">
          <h1>That page is not in the stack.</h1>
          <p>The sheet you asked for is not here. The shop still is.</p>
          <p>
            <Link href="/shop">Shop bundles</Link>
          </p>
        </div>
      </main>
    </>
  );
}
