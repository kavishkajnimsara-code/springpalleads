import { Footer } from "@/components/Footer";
import { LeadFunnel } from "@/components/LeadFunnel";
import { OfferBanner } from "@/components/OfferBanner";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-white via-slate-50/70 to-slate-100/70">
      <OfferBanner />
      <LeadFunnel />
      <Footer />
    </div>
  );
}
