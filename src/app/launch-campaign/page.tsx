'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/header';

const CustomCursor = dynamic(() => import('@/components/CustomCursor'));
const ClientShowcase = dynamic(() => import('@/components/client-showcase'));
const Footer = dynamic(() => import('@/components/footer'));

export default function LaunchCampaignPage() {
  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-background dark:bg-background font-montserrat overflow-hidden">
        <Header />
        <main>
          <ClientShowcase />
        </main>
        <Footer />
      </div>
    </>
  );
}
