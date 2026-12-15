import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Why } from "@/components/sections/why";
import { Gallery } from "@/components/sections/gallery";
import { Testimonials } from "@/components/sections/testimonials";
import { Location } from "@/components/sections/location";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingWa } from "@/components/floating-wa";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="konten">
        <Hero />
        <Services />
        <Why />
        <Gallery />
        <Testimonials />
        <Location />
      </main>
      <Footer />
      <FloatingWa />
    </>
  );
}
