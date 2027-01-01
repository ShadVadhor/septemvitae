import Evidence from "@/components/site/Evidence";
import Hero from "@/components/site/Hero";
import { Quality, Range } from "@/components/site/Product";
import { References, SiteFooter } from "@/components/site/References";
import SampleForm from "@/components/site/SampleForm";
import { Platform } from "@/components/site/Platform";
import { Consortium } from "@/components/site/Science";
import SiteHeader from "@/components/site/SiteHeader";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <Hero />
        <Platform />
        <Consortium />
        <Evidence />
        <Range />
        <Quality />
        <SampleForm />
        <References />
      </main>
      <SiteFooter />
    </div>
  );
}
