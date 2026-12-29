"use client";

import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger } from "@/animations/gsap";
import { CursorProvider } from "@/hooks/useCursor";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { ContextMenu } from "@/components/layout/ContextMenu";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Navigation } from "@/components/layout/Navigation";
import { PageLoader } from "@/components/layout/PageLoader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SmoothScroller } from "@/components/layout/SmoothScroller";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";

export function PortfolioExperience() {
  const [ready, setReady] = useState(false);

  const onDone = useCallback(() => {
    setReady(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => window.clearTimeout(id);
  }, [ready]);

  return (
    <CursorProvider>
      {!ready && <PageLoader onDone={onDone} />}
      <SmoothScroller>
        <AmbientBackground />
        <CustomCursor />
        <ContextMenu />
        <ScrollProgress />
        <Navigation />
        <main
          className={`relative z-10 transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          <Hero />
          <Projects />
          <About />
          <Experience />
          <Stack />
          <Journey />
          <Contact />
          <Footer />
        </main>
      </SmoothScroller>
    </CursorProvider>
  );
}
