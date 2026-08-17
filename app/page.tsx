"use client";

import { useState, useEffect } from "react";
import CinematicLoader from "@/components/cinematic-loader";
import CustomCursor from "@/components/custom-cursor";
import CinematicHero from "@/components/home/cinematic-hero";
import FleetSection from "@/components/home/fleet-section";
import FeaturedCar from "@/components/home/featured-car";
import DubaiSection from "@/components/home/dubai-section";
import StatsSection from "@/components/home/stats-section";
import HowItWorksCinematic from "@/components/home/how-it-works-cinematic";
import TestimonialsSection from "@/components/home/testimonials-section";
import FinalCTA from "@/components/home/final-cta";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <CinematicLoader onComplete={() => setLoading(false)} />}
      <CustomCursor />
      <CinematicHero />
      <FleetSection />
      <FeaturedCar />
      <DubaiSection />
      <StatsSection />
      <HowItWorksCinematic />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}
