"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, type Variants } from "motion/react";
import { CLOUDINARY_ASSETS } from "@/utils/cloudinary";
import { JOIN_ALLIANCE_FORM_URL } from "@/constants/contact";

interface NavLinkItem {
  href: string;
  label: string;
  isRoute?: boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  { href: "/", label: "Home", isRoute: true },
  { href: "#about", label: "About" },
  { href: "#diseases", label: "Diseases" },
  { href: "#focus", label: "Our Focus" },
  { href: "/achievements", label: "Achievements", isRoute: true },
  { href: "/gallery", label: "Gallery", isRoute: true },
  { href: "#members", label: "Members" },
  { href: "/donate", label: "Donation", isRoute: true },
  { href: "#enquiry", label: "Enquiry" },
  { href: "#contact", label: "Contact" },
];

/* Official NASTC Circular Logo Emblem */
const NastcEmblem: React.FC<{ className?: string }> = ({
  className = "w-11 h-11 sm:w-12 sm:h-12",
}) => (
  <div
    className={`relative ${className} rounded-full shadow-xs flex items-center justify-center flex-shrink-0 overflow-hidden select-none transition-transform duration-300 group-hover:scale-105`}
  >
    <Image
      src="/images/logo.png"
      alt="NASTC Official Logo"
      width={48}
      height={48}
      className="w-full h-full object-contain rounded-full select-none"
      priority
    />
  </div>
);

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const lastScrollY = lastScrollYRef.current;
      const delta = currentScrollY - lastScrollY;

      // Always visible and transparent at top of page on home; on subpages always scrolled style
      if (currentScrollY <= 60) {
        setIsVisible(true);
        setIsScrolled(false);
      } else {
        setIsScrolled(true);

        if (menuOpen) {
          setIsVisible(true);
        } else if (delta > 8 && currentScrollY > 120) {
          // Scrolling down: hide navbar
          setIsVisible(false);
        } else if (delta < -6) {
          // Scrolling up: reveal navbar
          setIsVisible(true);
        }
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    let observer: IntersectionObserver | null = null;
    if (isHomePage) {
      const sectionIds = NAV_LINKS.filter((link) => !link.isRoute && link.href.startsWith("#")).map(
        (link) => link.href.substring(1)
      );
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px" }
      );

      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer?.observe(element);
      });
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      if (observer) observer.disconnect();
    };
  }, [isHomePage]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Smooth scroll or route handler
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isRoute?: boolean
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    document.body.style.overflow = "";

    if (href === "/" || href === "#top") {
      if (isHomePage) {
        if (window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname);
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push("/");
      }
      return;
    }

    if (isRoute || href.startsWith("/")) {
      router.push(href);
      return;
    }

    const targetId = href.startsWith("#") ? href.substring(1) : href;

    if (!isHomePage) {
      // If we are not on the homepage, navigate to homepage with hash
      router.push(`/#${targetId}`);
      return;
    }

    // On homepage: smooth scroll
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    if (targetId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  // Motion animation variants for fullscreen menu
  const menuContainerVariants: Variants = {
    hidden: { opacity: 0, y: "-100%" },
    visible: {
      opacity: 1,
      y: "0%",
      transition: {
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      y: "-100%",
      transition: {
        duration: 0.35,
        ease: [0.7, 0, 0.84, 0] as const,
      },
    },
  };

  const navListVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.03,
        staggerDirection: -1,
      },
    },
  };

  // Staggered reveal animation from bottom to up one by one
  const navItemVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      y: 20,
      transition: { duration: 0.2 },
    },
  };

  return (
    <>
      {/* The Single Header - Fixed at Top with z-50, Full Width, Smart Hide-on-Scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out w-full ${!isVisible && !menuOpen ? "-translate-y-full shadow-none" : "translate-y-0"
          } ${menuOpen
            ? "bg-[#faf5f0] border-b border-[#231618]/10 py-5"
            : isScrolled || !isHomePage
              ? "bg-[#faf5f0]/95 backdrop-blur-md border-b border-[#231618]/[0.08] shadow-xs py-3.5"
              : "bg-transparent border-0 border-transparent shadow-none py-5"
          }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-16 flex items-center justify-between gap-3 sm:gap-4">
          {/* Logo & Brand Title */}
          <Link
            href={isHomePage ? "#top" : "/"}
            onClick={(e) => handleNavClick(e, isHomePage ? "top" : "/", !isHomePage)}
            className="group flex items-center gap-2.5 sm:gap-4 no-underline flex-shrink-0 select-none min-w-0"
          >
            <NastcEmblem className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12" />
            <div className="flex flex-col min-w-0">
              <span className="font-serif font-bold text-lg sm:text-2xl tracking-wider text-[#231618] leading-none mb-0.5 sm:mb-1 group-hover:text-[#8a1422] transition-colors">
                NASTC
              </span>
              <span className="text-[10px] sm:text-xs text-[#5c4a47] leading-tight font-medium tracking-tight group-hover:text-[#231618] transition-colors truncate max-w-[150px] xs:max-w-[240px] sm:max-w-none">
                National Alliance for Sickle Cell and Thalassemia Control
              </span>
            </div>
          </Link>

          {/* Right Action Area: Contact + Collapsible Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            {/* Join Alliance Button: visible on sm+ screens */}
            <a
              href={JOIN_ALLIANCE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-none font-semibold text-xs sm:text-[13px] tracking-wider uppercase text-white bg-[#7a0f1b] border border-[#7a0f1b] hover:bg-white hover:text-[#7a0f1b] hover:border-[#7a0f1b] transition-all duration-200 shadow-sm active:scale-[0.98]"
            >
              <span>Join Alliance</span>
              <ArrowRight className="w-3.5 h-3.5 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:translate-x-1" />
            </a>

            {/* Menu Toggle Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="p-2 flex flex-col justify-center items-end gap-[6px] w-11 h-11 cursor-pointer group select-none transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <span
                className={`h-[2.5px] rounded-full transition-all duration-300 origin-center ${menuOpen
                    ? "w-6 bg-[#231618] rotate-45 translate-y-[4px]"
                    : isScrolled || !isHomePage
                      ? "w-7 bg-[#231618] group-hover:bg-[#8a1422] group-hover:-translate-x-0.5"
                      : "w-7 bg-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] group-hover:bg-white/80 group-hover:-translate-x-0.5"
                  }`}
              />
              <span
                className={`h-[2.5px] rounded-full transition-all duration-300 origin-center ${menuOpen
                    ? "w-6 bg-[#231618] -rotate-45 -translate-y-[4px]"
                    : isScrolled || !isHomePage
                      ? "w-[18px] bg-[#231618] group-hover:w-7 group-hover:bg-[#8a1422]"
                      : "w-[18px] bg-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] group-hover:w-7 group-hover:bg-white/80"
                  }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Animated Collapsible Navigation Menu (Pure Nav Links revealed bottom-to-up) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={menuContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 w-full h-[100dvh] bg-[#faf5f0] text-[#231618] pt-[76px] sm:pt-[90px] pb-12 sm:pb-14 flex flex-col justify-start md:justify-center items-center overflow-y-auto overscroll-contain"
          >
            {/* Centered Navigation Links Grid */}
            <div className="w-full max-w-4xl px-5 sm:px-10 mx-auto my-0 md:my-auto py-2 sm:py-4">
              <motion.div
                variants={navListVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="grid grid-cols-1 md:grid-cols-2 gap-x-10 sm:gap-x-16 gap-y-1 sm:gap-y-3"
              >
                {NAV_LINKS.map((link, idx) => {
                  const isActive = link.isRoute
                    ? link.href === "/"
                      ? isHomePage && (!activeSection || activeSection === "top")
                      : pathname?.startsWith(link.href)
                    : isHomePage && activeSection === link.href.substring(1);
                  return (
                    <motion.div key={link.href} variants={navItemVariants}>
                      <Link
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href, link.isRoute)}
                        className={`group flex items-baseline justify-between py-2 sm:py-3.5 border-b transition-all duration-200 ${isActive
                            ? "border-[#8a1422] text-[#8a1422]"
                            : "border-[#231618]/12 text-[#231618] hover:border-[#8a1422] hover:text-[#8a1422]"
                          }`}
                      >
                        <div className="flex items-baseline gap-3 sm:gap-6">
                          <span className="text-[11px] sm:text-sm font-mono text-[#a89694] group-hover:text-[#8a1422] transition-colors">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="font-serif text-lg xs:text-xl sm:text-3xl lg:text-4xl font-normal tracking-tight group-hover:translate-x-2 transition-transform duration-200">
                            {link.label}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#a89694] group-hover:text-[#8a1422] group-hover:translate-x-1.5 transition-all" />
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Mobile Direct Action Buttons inside menu */}
              <motion.div
                variants={navItemVariants}
                className="mt-6 pt-4 border-t border-[#231618]/10 flex sm:hidden flex-col gap-2.5 w-full"
              >
                <a
                  href={JOIN_ALLIANCE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setMenuOpen(false);
                    document.body.style.overflow = "";
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 font-semibold text-xs tracking-wider uppercase text-white bg-[#7a0f1b] border border-[#7a0f1b] rounded-none shadow-xs active:scale-95"
                >
                  <span>Join Alliance</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};