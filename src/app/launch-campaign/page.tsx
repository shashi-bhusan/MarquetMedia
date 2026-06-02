'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/header';

const CustomCursor = dynamic(() => import('@/components/CustomCursor'));
const ComingSoon = dynamic(() => import('@/components/coming-soon'));
const Footer = dynamic(() => import('@/components/footer'));

export default function LaunchCampaignPage() {
  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-background dark:bg-background font-montserrat overflow-hidden">
        <Header />
        <main className="pt-16">
          <ComingSoon
            title="Launch Campaign"
            description="Get ready to launch your brand with our strategic campaign services. Something powerful is on the way."
          />
        </main>
        <Footer />
      </div>
    </>
  );
}
