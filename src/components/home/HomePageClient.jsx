"use client";

import React, { useState, useEffect } from "react";
import LoadingScreen from "@/components/common/LoadingScreen";
import Navbar from "@/components/common/Navbar";
import HomeHeroSection from "@/components/home/HomeHeroSection";
import HomeWorkFolderSection from "@/components/home/HomeWorkFolderSection";
import HomeServicesRowSection from "@/components/home/HomeServicesRowSection";
import HomeProcessJourneySection from "@/components/home/HomeProcessJourneySection";
import HomeStudioAboutSection from "@/components/home/HomeStudioAboutSection";
import HomeTestimonialsCard from "@/components/home/HomeTestimonialsCard";
import HomePostLaunchSection from "@/components/home/HomePostLaunchSection";
import HomeFaqSplitSection from "@/components/home/HomeFaqSplitSection";
import HomeFinalCtaSection from "@/components/home/HomeFinalCtaSection";
import Footer from "@/components/common/Footer";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomePageClient() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  // Initialize smooth scroll using Lenis & synchronize with GSAP ScrollTrigger
  useEffect(() => {
    if (!loadingComplete) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateRaf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      clearTimeout(refreshTimer);
      gsap.ticker.remove(updateRaf);
      lenis.destroy();
    };
  }, [loadingComplete]);

  return (
    <>
      <LoadingScreen onComplete={() => setLoadingComplete(true)} />

      <div className="relative flex flex-col min-h-screen bg-[#F4F4F0]">
        <Navbar />
        <main className="flex-1">
          <HomeHeroSection ready={loadingComplete} />
          <HomeWorkFolderSection />
          <HomeServicesRowSection />
          <HomeProcessJourneySection />
          <HomeStudioAboutSection />
          <HomeTestimonialsCard />
          <HomePostLaunchSection />
          <HomeFaqSplitSection />
          <HomeFinalCtaSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
