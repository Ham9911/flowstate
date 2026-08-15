import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Features from "@/components/sections/Features";
import Showcase from "@/components/sections/Showcase";
import Bento from "@/components/sections/Bento";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Features />
      <Showcase />
      <Bento />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
    </>
  );
}
