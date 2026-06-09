"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MediaCarousel, { MediaItem } from "@/components/ui/media-carousel";
import { Calendar, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ClientData {
  id: string;
  name: string;
  launchDate: string;
  description: string;
  media: MediaItem[];
}

const clientsData: ClientData[] = [
  {
    id: "saraswaan",
    name: "Saraswaan Jewellers",
    launchDate: "October 2023",
    description:
      "The launch of Saraswaan was meticulously planned and executed to establish the brand as a distinguished name in the luxury jewellery segment. From strategic planning and brand positioning to creative production and integrated marketing, every aspect of the campaign was designed to create a powerful market debut. The launch encompassed a comprehensive mix of digital promotions, radio advertising, outdoor hoardings, high-impact creative assets, and end-to-end event execution, ensuring maximum visibility across audiences and communication channels. Through compelling storytelling, premium visual production, and a well-orchestrated launch event, the campaign generated significant excitement, strong public engagement, and exceptional footfall during the opening phase. The successful launch not only created widespread brand awareness but also positioned Saraswaan as a contemporary destination that seamlessly blends heritage, craftsmanship, and modern elegance.",
    media: [
      { src: "/Blogs/Sarasawaan 1.jpeg", type: "image" },
      { src: "/Blogs/Sarasawaan 2.jpeg", type: "image" },
      { src: "/Blogs/Sarasawaan 3.mp4", type: "video" },
      { src: "/Blogs/Sarasawaan 4.jpeg", type: "image" },
    ],
  },
  {
    id: "mocha-ranchi",
    name: "Mocha Ranchi",
    launchDate: "January 2020",
    description:
      "The launch of Mocha Ranchi was strategically designed to establish the brand as a vibrant lifestyle, cafe, and dining destination in the city. From campaign strategy and brand positioning to creative production and launch execution, every element was crafted to generate excitement and anticipation ahead of the opening. The campaign leveraged a comprehensive mix of professional shoots, radio advertising, outdoor hoardings, digital promotions, content-driven marketing, influencer engagement, and on-ground branding to maximize visibility and audience reach. Through impactful storytelling and integrated marketing efforts, the launch created significant buzz, attracted a large audience, and drove substantial footfall during the opening phase. The campaign successfully positioned Mocha Ranchi as a go-to destination for memorable dining experiences, social gatherings, and contemporary café culture, creating a strong market presence and lasting brand recall from day one.",
    media: [
      { src: "/Blogs/Mocha ranchi 1 .webp", type: "image" },
      { src: "/Blogs/Mocha Ranchi 2.jpeg", type: "image" },
      { src: "/Blogs/Mocha ranchi 3.jpeg", type: "image" },
    ],
  },
  {
    id: "mocha-tatanagar",
    name: "Mocha Tatanagar",
    launchDate: "November 2023",
    description:
      "The launch of Mocha Tatanagar was designed to introduce a premium cafe and bar experience to the city, creating excitement and anticipation among food lovers and lifestyle audiences. Through strategic launch communication, engaging digital campaigns, and impactful promotional activities, the brand quickly captured attention and built strong market awareness. The campaign generated substantial audience interest, drove significant footfall during the opening phase, and established Mocha Tatanagar as a vibrant destination for dining, social gatherings, and nightlife. By highlighting its unique ambience, curated menu, and elevated customer experience, the launch successfully positioned the brand as a preferred social hotspot in the city.",
    media: [
      { src: "/Blogs/Mocha Tata 1 .jpeg", type: "image" },
      { src: "/Blogs/Mocha Tata 2.jpeg", type: "image" },
      { src: "/Blogs/Mocha tata 3.jpeg", type: "image" },
    ],
  },
  {
    id: "anardana",
    name: "Anardana Ranchi",
    launchDate: "October 2024",
    description:
      "The launch of Anardana marked the arrival of Delhi's renowned restaurant chain in Ranchi, with a campaign strategically designed to build anticipation, drive engagement, and establish the brand as a premier destination for dining and social experiences. Leveraging a powerful mix of radio promotions, influencer collaborations, digital storytelling, and targeted marketing initiatives, the campaign generated widespread excitement across the city ahead of the launch. The results reflected the campaign's impact, delivering over 1.25 million engagements through radio activations, 1.5 million+ views through a carefully curated influencer network, and more than 200 walk-ins on launch day alone. By highlighting Anardana's distinctive ambience, exceptional culinary offerings, and vibrant atmosphere, the campaign successfully attracted families, food enthusiasts, and social diners alike, positioning the brand as one of Ranchi's most anticipated hospitality launches and creating a strong market presence from day one.",
    media: [
      { src: "/Blogs/Anardana 1 .png", type: "image" },
      { src: "/Blogs/Anardana 2.mp4", type: "video" },
      { src: "/Blogs/Anardana 3.mp4", type: "video" },
    ],
  },
  {
    id: "swarnabhumi",
    name: "Swarnabhumi Ranchi",
    launchDate: "October 2019",
    description:
      "The launch campaign for Swarnabhumi was crafted to establish the venue as a premier destination for weddings, celebrations, corporate events, and social gatherings. Through strategic marketing, engaging visual storytelling, digital promotions, and targeted audience outreach, the campaign generated strong anticipation and excitement among event planners, families, and businesses. The launch created significant buzz in the market, attracted a high volume of inquiries and venue visits, and positioned Swarnabhumi as a sophisticated event space known for its grandeur, versatility, and exceptional hospitality. By showcasing the venue's elegant ambience and memorable event experiences, the campaign successfully built awareness and a strong presence from day one.",
    media: [
      { src: "/Blogs/Swarnabhumi 1 .jpeg", type: "image" },
      { src: "/Blogs/swarnabhumi 2.jpeg", type: "image" },
      { src: "/Blogs/swarnabhumi 3.jpeg", type: "image" },
      { src: "/Blogs/swarnabhumi 4.jpeg", type: "image" },
    ],
  },
  {
    id: "jerry-land",
    name: "Jerry Land - Gamezone & Cafe",
    launchDate: "December 2022",
    description:
      "The launch campaign for Jerry Land was designed to introduce a one-of-a-kind family entertainment destination that brings together fun, gaming, dining, and memorable experiences under one roof. Through a strategic mix of digital promotions, engaging content, influencer collaborations, and targeted outreach, the campaign generated significant excitement among families, children, and young audiences ahead of the launch. The buzz created around the brand translated into strong footfall, high engagement, and widespread awareness within the city. By highlighting Jerry Land's unique blend of arcade games, interactive attractions, celebrations, and café experiences, the campaign successfully positioned it as a go-to destination for family entertainment and leisure.",
    media: [
      { src: "/Blogs/Jerry Land.1 webp", type: "image" },
      { src: "/Blogs/Jerry Land 2.MOV", type: "video" },
      { src: "/Blogs/Jerryland 3.webp", type: "image" },
    ],
  },
  {
    id: "mcdonalds",
    name: "McDonald's",
    launchDate: "June 2025",
    description:
      "The launch of McDonald's was executed through a strategically planned, high-impact campaign designed to generate anticipation, maximize visibility, and drive strong footfall from day one. From launch strategy and promotional planning to creative production and on-ground execution, every aspect of the campaign was tailored to create a memorable market entry. The campaign leveraged a powerful mix of radio advertising, outdoor hoardings, digital marketing, influencer advertisements, influencer meetups, professional shoots, social media promotions, and launch-day activations to build widespread excitement across the city. By engaging leading content creators and local influencers, the campaign amplified brand reach, generated authentic audience engagement, and created significant pre-launch buzz. The launch successfully attracted families, young consumers, and food enthusiasts, resulting in strong opening-day participation and extensive brand awareness. Combining McDonald's global appeal with localized marketing initiatives, the campaign delivered a highly successful launch and reinforced the brand's position as a preferred quick-service dining destination.",
    media: [
      { src: "/Blogs/MacD 1 .jpeg", type: "image" },
      { src: "/Blogs/MacD 2.jpeg", type: "image" },
    ],
  },
];

interface ClientSectionProps {
  client: ClientData;
  index: number;
  isReversed: boolean;
}

function ClientSection({ client, index, isReversed }: ClientSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const contentDirection = isReversed ? 50 : -50;
      const mediaDirection = isReversed ? -50 : 50;

      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: contentDirection },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        mediaRef.current,
        { opacity: 0, x: mediaDirection },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isReversed]);

  const content = (
    <div ref={contentRef} className="flex flex-col justify-center h-full">
      {/* Section Number */}
      <div className="mb-4">
        <span className="text-6xl md:text-8xl font-baskerville font-bold text-foreground/10">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Client Name */}
      <h2 className="font-baskerville text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
        {client.name}
      </h2>

      {/* Launch Date */}
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="w-5 h-5 text-foreground/60" />
        <span className="font-montserrat text-sm uppercase tracking-wider text-foreground/60">
          Launched in {client.launchDate}
        </span>
      </div>

      {/* Description */}
      <p className="font-montserrat text-base md:text-lg text-foreground/70 leading-relaxed mb-8">
        {client.description}
      </p>

      {/* CTA */}
      <div className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition-colors cursor-pointer group">
        <span className="font-montserrat text-sm uppercase tracking-wider font-medium">
          View Case Study
        </span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );

  const media = (
    <div ref={mediaRef} className="h-full flex items-center">
      <MediaCarousel items={client.media} />
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id={client.id}
      className={`py-16 md:py-24 border-b border-border/30 last:border-b-0`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center ${
            isReversed ? "lg:flex-row-reverse" : ""
          }`}
        >
          {isReversed ? (
            <>
              <div className="order-2 lg:order-1">{media}</div>
              <div className="order-1 lg:order-2">{content}</div>
            </>
          ) : (
            <>
              <div className="order-1">{content}</div>
              <div className="order-2">{media}</div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default function ClientShowcase() {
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
        <h1 className="font-baskerville text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
          Our <span className="italic">Success</span> Stories
        </h1>
        <p className="font-montserrat text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto">
          Discover how we've helped brands create powerful market debuts through
          strategic planning, creative production, and integrated marketing.
        </p>

        {/* Client Count */}
        <div className="mt-12 flex items-center justify-center gap-8 md:gap-12">
          <div className="text-center">
            <span className="block font-baskerville text-4xl md:text-5xl font-bold text-foreground">
              {clientsData.length}+
            </span>
            <span className="font-montserrat text-sm uppercase tracking-wider text-foreground/50">
              Brands Launched
            </span>
          </div>
          <div className="w-px h-12 bg-border/50" />
          <div className="text-center">
            <span className="block font-baskerville text-4xl md:text-5xl font-bold text-foreground">
              100%
            </span>
            <span className="font-montserrat text-sm uppercase tracking-wider text-foreground/50">
              Success Rate
            </span>
          </div>
          <div className="w-px h-12 bg-border/50" />
          <div className="text-center">
            <span className="block font-baskerville text-4xl md:text-5xl font-bold text-foreground">
              5+
            </span>
            <span className="font-montserrat text-sm uppercase tracking-wider text-foreground/50">
              Years Experience
            </span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      {/* Client Sections */}
      {clientsData.map((client, index) => (
        <ClientSection
          key={client.id}
          client={client}
          index={index}
          isReversed={index % 2 === 1}
        />
      ))}

      {/* Bottom CTA */}
      <div className="py-20 md:py-28 text-center px-4 bg-muted/30">
        <h2 className="font-baskerville text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
          Ready to Launch <span className="italic">Your</span> Brand?
        </h2>
        <p className="font-montserrat text-lg text-foreground/60 max-w-xl mx-auto mb-8">
          Let's create your success story together. Get in touch to discuss your
          next big launch.
        </p>
      </div>
    </div>
  );
}
