import { site } from "@/config/site";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { FeaturedGallery } from "@/components/home/FeaturedGallery";
import { Journey } from "@/components/home/Journey";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { FinanceSimulator } from "@/components/home/FinanceSimulator";
import { Marquee } from "@/components/ui/Marquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Marquee items={site.areas} label="Bairros de atuação" />
      <FeaturedGallery />
      <Journey />
      <Stats />
      <Testimonials />
      <FinanceSimulator />
    </>
  );
}
