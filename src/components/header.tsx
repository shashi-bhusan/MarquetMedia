"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const activeSectionRef = useRef(activeSection);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const handleSectionChange = () => {
      const sections = ["home", "about", "services", "portfolio", "testimonials"];
      const scrollPosition = window.scrollY;
      const viewportHeight = window.innerHeight;
      const triggerPoint = scrollPosition + viewportHeight * 0.3;

      let currentSection = "home";
      let closestDistance = Infinity;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = rect.top + scrollPosition;
          const elementBottom = elementTop + rect.height;
          const elementCenter = elementTop + rect.height * 0.5;
          
          const isInViewport = elementBottom > scrollPosition && elementTop < scrollPosition + viewportHeight;
          
          if (isInViewport) {
            if (triggerPoint >= elementTop && triggerPoint <= elementBottom) {
              currentSection = section;
              break;
            } else {
              const distanceToCenter = Math.abs(elementCenter - triggerPoint);
              if (distanceToCenter < closestDistance) {
                closestDistance = distanceToCenter;
                currentSection = section;
              }
            }
          }
        }
      }

      if (scrollPosition + viewportHeight >= document.documentElement.scrollHeight - 10) {
        const testimonialsElement = document.getElementById("testimonials");
        currentSection = testimonialsElement ? "testimonials" : "portfolio";
      }

      if (currentSection !== activeSectionRef.current) {
        setActiveSection(currentSection);
      }
    };

    let ticking = false;
    const optimizedScrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          handleSectionChange();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", optimizedScrollHandler, { passive: true });
    handleSectionChange();

    return () => {
      window.removeEventListener("scroll", optimizedScrollHandler);
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    if (typeof window === 'undefined') return;
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: "smooth",
        block: "start"
      });
    }
    setIsMobileMenuOpen(false);
  };

  const sectionItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "testimonials", label: "Testimonials" },
  ];

  const pageItems = [
    { href: "/launch-campaign", label: "Launch Campaign" },
    { href: "/blogs", label: "Blogs" },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-background/95 dark:bg-background/95 backdrop-blur-md border-b border-border/50' 
            : 'bg-transparent'
        }`}
      >
        <div className="py-4 px-4 md:px-6 lg:px-8">
          <nav className="flex items-center justify-between max-w-7xl mx-auto">
            {/* Logo */}
            {isHomePage ? (
              <div 
                className="cursor-pointer transition-transform duration-300 hover:scale-105"
                onClick={() => handleNavClick("home")}
              >
                <Image
                  src="/logo.png"
                  alt="Marquet Media"
                  width={150}
                  height={50}
                  className="h-10 md:h-12 w-auto transition-all duration-300 svg-logo"
                  priority
                />
              </div>
            ) : (
              <Link 
                href="/"
                className="cursor-pointer transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src="/logo.png"
                  alt="Marquet Media"
                  width={150}
                  height={50}
                  className="h-10 md:h-12 w-auto transition-all duration-300 svg-logo"
                  priority
                />
              </Link>
            )}

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {/* Section navigation items (scroll on homepage, link to homepage sections from other pages) */}
              {sectionItems.map((item) => (
                isHomePage ? (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative group font-montserrat font-medium text-sm uppercase tracking-wider transition-all duration-500 ease-out hover:text-foreground ${
                      activeSection === item.id 
                        ? 'text-foreground' 
                        : 'text-foreground/60'
                    }`}
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-foreground/30 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left" />
                    <span 
                      className={`absolute -bottom-1 left-0 right-0 h-px bg-foreground transition-all duration-500 ease-out ${
                        activeSection === item.id 
                          ? 'scale-x-100 opacity-100' 
                          : 'scale-x-0 opacity-0'
                      }`}
                      style={{ 
                        transformOrigin: 'left center',
                        background: activeSection === item.id 
                          ? 'linear-gradient(90deg, var(--foreground) 0%, var(--foreground) 100%)' 
                          : 'transparent'
                      }}
                    />
                    {activeSection === item.id && (
                      <span className="absolute inset-0 bg-foreground/5 rounded-md scale-110 opacity-50 animate-pulse" />
                    )}
                  </button>
                ) : (
                  <Link
                    key={item.id}
                    href={item.id === "home" ? "/" : `/#${item.id}`}
                    className="relative group font-montserrat font-medium text-sm uppercase tracking-wider transition-all duration-500 ease-out hover:text-foreground text-foreground/60"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-foreground/30 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left" />
                  </Link>
                )
              ))}

              {/* Page navigation items */}
              {pageItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative group font-montserrat font-medium text-sm uppercase tracking-wider transition-all duration-500 ease-out hover:text-foreground ${
                    pathname === item.href 
                      ? 'text-foreground' 
                      : 'text-foreground/60'
                  }`}
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-foreground/30 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left" />
                  <span 
                    className={`absolute -bottom-1 left-0 right-0 h-px bg-foreground transition-all duration-500 ease-out ${
                      pathname === item.href 
                        ? 'scale-x-100 opacity-100' 
                        : 'scale-x-0 opacity-0'
                    }`}
                    style={{ transformOrigin: 'left center' }}
                  />
                  {pathname === item.href && (
                    <span className="absolute inset-0 bg-foreground/5 rounded-md scale-110 opacity-50 animate-pulse" />
                  )}
                </Link>
              ))}
            </div>

            {/* Right Side - Desktop */}
            <div className="hidden lg:flex items-center space-x-4">
              <ThemeToggle variant="dropdown" />
              
              <ProfessionalButton
                variant="professional"
                size="lg"
                className="font-montserrat font-medium px-6 py-2 text-sm uppercase tracking-wider"
                magneticStrength={20}
                hoverScale={1.03}
                showContactForm={true}
              >
                COLLABORATE with Us
              </ProfessionalButton>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-3">
              <ThemeToggle />
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-9 h-9 rounded-full border border-border/30 text-foreground hover:bg-foreground/10"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div 
            className="absolute inset-0 bg-background/95 backdrop-blur-md"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative pt-20 pb-8 px-4">
            <nav className="flex flex-col space-y-6 text-center">
              {/* Section items */}
              {sectionItems.map((item) => (
                isHomePage ? (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative group font-montserrat font-medium text-2xl uppercase tracking-wider transition-all duration-500 hover:text-foreground ${
                      activeSection === item.id 
                        ? 'text-foreground' 
                        : 'text-foreground/60'
                    }`}
                  >
                    {item.label}
                    <span 
                      className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-px bg-foreground transition-all duration-500 ease-out ${
                        activeSection === item.id 
                          ? 'scale-x-100 opacity-100' 
                          : 'scale-x-0 opacity-0'
                      }`}
                    />
                    {activeSection === item.id && (
                      <span className="absolute inset-0 bg-foreground/5 rounded-lg scale-110 opacity-30 animate-pulse" />
                    )}
                  </button>
                ) : (
                  <Link
                    key={item.id}
                    href={item.id === "home" ? "/" : `/#${item.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="relative group font-montserrat font-medium text-2xl uppercase tracking-wider transition-all duration-500 hover:text-foreground text-foreground/60"
                  >
                    {item.label}
                  </Link>
                )
              ))}

              {/* Page items */}
              {pageItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`relative group font-montserrat font-medium text-2xl uppercase tracking-wider transition-all duration-500 hover:text-foreground ${
                    pathname === item.href 
                      ? 'text-foreground' 
                      : 'text-foreground/60'
                  }`}
                >
                  {item.label}
                  <span 
                    className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-px bg-foreground transition-all duration-500 ease-out ${
                      pathname === item.href 
                        ? 'scale-x-100 opacity-100' 
                        : 'scale-x-0 opacity-0'
                    }`}
                  />
                  {pathname === item.href && (
                    <span className="absolute inset-0 bg-foreground/5 rounded-lg scale-110 opacity-30 animate-pulse" />
                  )}
                </Link>
              ))}
              
              <div className="pt-8">
                <ProfessionalButton
                  onClick={() => handleNavClick("testimonials")}
                  variant="professional"
                  size="lg"
                  className="font-montserrat font-medium px-8 py-3 text-sm uppercase tracking-wider"
                  magneticStrength={20}
                  hoverScale={1.03}
                  showContactForm={true}
                >
                  Let's Collaborate
                </ProfessionalButton>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
