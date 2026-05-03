'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/header';
import HeroSection from '@/components/section/hero-section';
import { ErrorBoundary } from '@/components/ErrorBoundary';

/** Below-the-fold: split into separate chunks so first paint and TTI improve */
const CustomCursor = dynamic(() => import('@/components/CustomCursor'));
const AboutSection = dynamic(() => import('@/components/section/about-section'));
const Services = dynamic(() => import('@/components/section/services'));
const PortfolioSection = dynamic(() => import('@/components/section/portfolio section'));
const TestimonialSection = dynamic(() => import('@/components/section/testimonial'));
const Footer = dynamic(() => import('@/components/footer'));

export default function Home() {
  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-background dark:bg-background font-montserrat overflow-hidden">
        <Header />
        <main>
          <HeroSection />
          <ErrorBoundary>
            <AboutSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <Services />
          </ErrorBoundary>
          <ErrorBoundary>
            <PortfolioSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <TestimonialSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <Footer />
          </ErrorBoundary>
        </main>
      </div>
    </>
  );
}
