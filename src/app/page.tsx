"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import CategoryDefinition from "@/components/CategoryDefinition";
import HowItWorks from "@/components/HowItWorks";
import PlayScenarios from "@/components/PlayScenarios";
import AgeTimeline from "@/components/AgeTimeline";
import Philosophy from "@/components/Philosophy";
import Products from "@/components/Products";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <CategoryDefinition />
        <HowItWorks />
        <PlayScenarios />
        <AgeTimeline />
        <Philosophy />
        <Products />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
