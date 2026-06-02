"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Rocket, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ProfessionalButton } from "@/components/ui/professional-button";

interface ComingSoonProps {
  title: string;
  description?: string;
}

export default function ComingSoon({ title, description }: ComingSoonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        iconRef.current,
        { scale: 0, rotation: -180, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 0.8 }
      )
        .fromTo(
          titleRef.current,
          { y: 40, opacity: 0, filter: "blur(10px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6 },
          "-=0.3"
        )
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.2"
        )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4 },
          "-=0.1"
        );

      gsap.to(iconRef.current, {
        y: -10,
        duration: 2,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex items-center justify-center bg-background px-4"
    >
      <div className="text-center max-w-2xl mx-auto">
        <div
          ref={iconRef}
          className="inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full bg-foreground/5 border border-foreground/10 mb-8"
        >
          <Rocket className="w-12 h-12 md:w-16 md:h-16 text-foreground/70" />
        </div>

        <h1
          ref={titleRef}
          className="font-baskerville text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4"
        >
          {title}
        </h1>

        <div className="flex items-center justify-center gap-2 mb-6">
          <Clock className="w-5 h-5 text-foreground/50" />
          <p className="font-montserrat text-lg md:text-xl text-foreground/60 uppercase tracking-wider">
            Coming Soon
          </p>
        </div>

        <p
          ref={subtitleRef}
          className="font-montserrat text-base md:text-lg text-foreground/50 mb-10 max-w-md mx-auto"
        >
          {description ||
            "We're working on something exciting. Stay tuned for updates!"}
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <ProfessionalButton
              variant="professional"
              size="lg"
              className="font-montserrat font-medium px-8 py-3 text-sm uppercase tracking-wider"
              magneticStrength={20}
              hoverScale={1.03}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </ProfessionalButton>
          </Link>
        </div>

        <div className="mt-16 flex items-center justify-center gap-8 text-foreground/30">
          <div className="w-16 h-px bg-foreground/20" />
          <span className="font-montserrat text-xs uppercase tracking-widest">
            Marquet Media
          </span>
          <div className="w-16 h-px bg-foreground/20" />
        </div>
      </div>
    </div>
  );
}
