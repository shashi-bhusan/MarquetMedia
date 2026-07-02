"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lightbulb, Target, Eye, Sparkles, Globe, Heart, MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

function AnimatedSection({ children, className = "" }: SectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className={className}>
      {children}
    </div>
  );
}

interface HighlightCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function HighlightCard({ icon, title, description }: HighlightCardProps) {
  return (
    <div className="group p-6 rounded-2xl bg-muted/30 dark:bg-muted/20 border border-border/50 hover:border-foreground/20 transition-all duration-300 hover:shadow-lg">
      <div className="w-12 h-12 rounded-xl bg-foreground/5 dark:bg-foreground/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h4 className="font-baskerville text-lg font-semibold text-foreground mb-2">
        {title}
      </h4>
      <p className="font-montserrat text-sm text-foreground/70 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

interface QuestionCardProps {
  question: string;
}

function QuestionCard({ question }: QuestionCardProps) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-foreground/5 dark:bg-foreground/10 border-l-4 border-foreground/30">
      <MessageCircle className="w-5 h-5 text-foreground/60 mt-0.5 flex-shrink-0" />
      <p className="font-montserrat text-foreground/80 italic">{question}</p>
    </div>
  );
}

export default function BlogContent() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <div
        ref={headerRef}
        className="pt-24 pb-16 md:pt-32 md:pb-20 text-center px-4"
      >
        <span className="inline-block font-montserrat text-sm uppercase tracking-[0.2em] text-foreground/50 mb-4">
          Marquet Media Blog
        </span>
        <h1 className="font-baskerville text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-4xl mx-auto leading-tight">
          Your Brand Is Talking… <br />
          <span className="italic">But Is Anyone Listening?</span>
        </h1>
        <p className="font-montserrat text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto">
          How the Right Digital Strategy Helps Your Business Stand Out in a Crowded Market
        </p>
      </div>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      {/* Main Content */}
      <article className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
        {/* Introduction */}
        <AnimatedSection className="mb-16">
          <p className="font-montserrat text-lg md:text-xl text-foreground/80 leading-relaxed mb-6">
            Every day, thousands of brands compete for attention online. People scroll through endless posts, advertisements, and videos within seconds. In this fast-moving digital world, simply being present is not enough. Your brand needs to create an impression that people remember.
          </p>
          <p className="font-montserrat text-lg md:text-xl text-foreground/80 leading-relaxed">
            A beautiful logo, a few social media posts, or occasional advertisements cannot build a strong brand alone. Successful brands are built through a combination of <span className="font-semibold text-foreground">strategy, creativity, consistency, and meaningful communication</span>.
          </p>
        </AnimatedSection>

        {/* Section: Difference Between Posting and Building */}
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-foreground/70" />
            </div>
            <h2 className="font-baskerville text-2xl md:text-3xl font-bold text-foreground">
              The Difference Between Posting and Building a Brand
            </h2>
          </div>
          <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed mb-8">
            Many businesses focus on creating more content, but they often miss the bigger picture. Content is not just about filling your social media calendar — it is about connecting with your audience.
          </p>
          <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed mb-6">
            Every post, campaign, and design should answer important questions:
          </p>
          <div className="space-y-3 mb-8">
            <QuestionCard question="Who are we speaking to?" />
            <QuestionCard question="What value are we providing?" />
            <QuestionCard question="Why should customers choose us over others?" />
          </div>
          <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed">
            A strong brand does not just promote products or services; it <span className="font-semibold text-foreground">creates trust and builds relationships</span>.
          </p>
        </AnimatedSection>

        {/* Section: First Impressions */}
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center">
              <Eye className="w-5 h-5 text-foreground/70" />
            </div>
            <h2 className="font-baskerville text-2xl md:text-3xl font-bold text-foreground">
              First Impressions Happen Faster Than You Think
            </h2>
          </div>
          <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed mb-6">
            Your audience forms an opinion about your brand within seconds. From your visuals and messaging to your online presence, everything contributes to how people perceive your business.
          </p>
          <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-muted/50 to-muted/30 dark:from-muted/30 dark:to-muted/10 border border-border/50">
            <p className="font-montserrat text-base md:text-lg text-foreground/80 leading-relaxed">
              A consistent brand identity helps customers <span className="font-semibold text-foreground">recognize you, trust you, and remember you</span>. This is why professional design, clear communication, and strategic marketing play an important role in business growth.
            </p>
          </div>
        </AnimatedSection>

        {/* Section: Creativity Needs Strategy */}
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-foreground/70" />
            </div>
            <h2 className="font-baskerville text-2xl md:text-3xl font-bold text-foreground">
              Creativity Needs Strategy
            </h2>
          </div>
          <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed mb-8">
            Creative ideas grab attention, but strategy turns attention into results. A successful marketing approach combines:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <HighlightCard
              icon={<Lightbulb className="w-6 h-6 text-foreground/70" />}
              title="Creative Storytelling"
              description="Sharing your brand's journey, values, and purpose in a way people connect with."
            />
            <HighlightCard
              icon={<Eye className="w-6 h-6 text-foreground/70" />}
              title="Strong Visual Identity"
              description="Creating designs and visuals that reflect your brand personality."
            />
            <HighlightCard
              icon={<Heart className="w-6 h-6 text-foreground/70" />}
              title="Audience Understanding"
              description="Knowing what your customers need, like, and expect."
            />
            <HighlightCard
              icon={<MessageCircle className="w-6 h-6 text-foreground/70" />}
              title="Consistent Communication"
              description="Maintaining the same brand voice across all platforms."
            />
          </div>
          <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed mt-8">
            When creativity and strategy work together, brands become more recognizable and impactful.
          </p>
        </AnimatedSection>

        {/* Section: Digital Presence */}
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center">
              <Globe className="w-5 h-5 text-foreground/70" />
            </div>
            <h2 className="font-baskerville text-2xl md:text-3xl font-bold text-foreground">
              Why Businesses Need a Strong Digital Presence
            </h2>
          </div>
          <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed mb-8">
            Today, customers research brands before making decisions. Your website, social media, and online content influence whether they trust your business.
          </p>
          <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed mb-6">
            A strong digital presence helps you:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
            {[
              "Build credibility",
              "Reach the right audience",
              "Increase brand awareness",
              "Create stronger customer relationships",
              "Stay ahead of competitors",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl bg-foreground/5 dark:bg-foreground/10"
              >
                <div className="w-2 h-2 rounded-full bg-foreground/40" />
                <span className="font-montserrat text-sm text-foreground/80">{item}</span>
              </div>
            ))}
          </div>
          <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed">
            Your online presence is not just a marketing tool — it is your brand's <span className="font-semibold text-foreground">first conversation with potential customers</span>.
          </p>
        </AnimatedSection>

        {/* Section: Building Brands */}
        <AnimatedSection className="mb-16">
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-foreground/5 to-foreground/10 dark:from-foreground/10 dark:to-foreground/5 border border-border/50">
            <h2 className="font-baskerville text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
              Building Brands That People Remember
            </h2>
            <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed text-center mb-6">
              At Marquet Media, we believe every brand has a unique story. Our goal is to transform ideas into powerful brand experiences through creative solutions, strategic marketing, and impactful communication.
            </p>
            <p className="font-baskerville text-xl md:text-2xl text-foreground text-center italic">
              Because a successful brand is not just seen — it is remembered.
            </p>
          </div>
        </AnimatedSection>

        {/* Final Thoughts */}
        <AnimatedSection>
          <div className="border-t border-border/50 pt-12">
            <h2 className="font-baskerville text-2xl md:text-3xl font-bold text-foreground mb-6">
              Final Thoughts
            </h2>
            <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed mb-6">
              In a competitive market, businesses don't need to be everywhere; they need to be <span className="font-semibold text-foreground">meaningful wherever they appear</span>. The right strategy helps your brand connect with people, create trust, and grow with purpose.
            </p>
            <div className="p-6 md:p-8 rounded-2xl bg-foreground text-background">
              <p className="font-baskerville text-xl md:text-2xl text-center leading-relaxed">
                Your brand is already talking. <br />
                <span className="italic">The question is — are people listening?</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </article>

      {/* Bottom CTA */}
      <div className="py-20 md:py-28 text-center px-4 bg-muted/30">
        <h2 className="font-baskerville text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
          Ready to Make Your Brand <span className="italic">Unforgettable</span>?
        </h2>
        <p className="font-montserrat text-lg text-foreground/60 max-w-xl mx-auto mb-8">
          Let's create a brand experience that resonates with your audience and drives real results.
        </p>
      </div>
    </div>
  );
}
