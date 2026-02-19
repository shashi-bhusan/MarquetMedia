'use client';

import dynamic from 'next/dynamic';
import Header from "@/components/header";
import HeroSection from "@/components/section/hero-section";
import CustomCursor from "@/components/CustomCursor";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const AboutSection = dynamic(() => import("@/components/section/about-section"), { ssr: false });
const Services = dynamic(() => import("@/components/section/services"), { ssr: false });
const PortfolioSection = dynamic(() => import("@/components/section/portfolio section"), { ssr: false });
const TestimonialSection = dynamic(() => import("@/components/section/testimonial"), { ssr: false });
const Footer = dynamic(() => import("@/components/footer"), { ssr: false });

export default function Home() {
  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-background dark:bg-background font-montserrat overflow-hidden">
        <Header />
        <main>
          <HeroSection />
          <ErrorBoundary><AboutSection /></ErrorBoundary>
          <ErrorBoundary><Services /></ErrorBoundary>
          <ErrorBoundary><PortfolioSection /></ErrorBoundary>
          <ErrorBoundary><TestimonialSection /></ErrorBoundary>
          <ErrorBoundary><Footer /></ErrorBoundary>
        </main>
      </div>
    </>
  );
}
