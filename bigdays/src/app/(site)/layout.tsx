import { FloatCta } from "@/components/float-cta";
import { Header } from "@/components/header";
import { Footer, SaleBar, currentSale } from "@/components/ui";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const onSale = currentSale();
  return (
    <>
      <SaleBar onSale={onSale} />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <FloatCta />
    </>
  );
}
