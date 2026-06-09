'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/header';

const CustomCursor = dynamic(() => import('@/components/CustomCursor'));
const ComingSoon = dynamic(() => import('@/components/coming-soon'));
const Footer = dynamic(() => import('@/components/footer'));

export default function BlogsPage() {
  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-background dark:bg-background font-montserrat overflow-hidden">
        <Header />
        <main className="pt-16">
          <ComingSoon
            title="Blogs"
            description="Insights, stories, and creative inspiration. Our blog is coming soon with fresh content for you."
          />
        </main>
        <Footer />
      </div>
    </>
  );
}
