"use client";

import Image from 'next/image';
import AppMark from "@/components/AppMark";
import { visibleApps } from "@/data/apps";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const firstBioRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [bioWidth, setBioWidth] = useState<number | undefined>(undefined);
  const [firstLineWidth, setFirstLineWidth] = useState<number | undefined>(undefined);
  const [activeHref, setActiveHref] = useState<string | null>(null);

  useEffect(() => {
    const measure = () => {
      if (titleRef.current) {
        setBioWidth(titleRef.current.offsetWidth + 20);
      }
      if (firstBioRef.current) {
        setFirstLineWidth(firstBioRef.current.offsetWidth);
      }
    };
    measure();
    const timer = setTimeout(measure, 100);
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!activeHref) return;
      if (listRef.current?.contains(event.target as Node)) return;
      setActiveHref(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [activeHref]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: 0.15,
        staggerChildren: 0.07,
      },
    },
  };

  return (
    <main className="min-h-dvh flex flex-col selection:bg-[#ea580c] selection:text-white bg-[#FAFAFA] overflow-x-hidden overflow-y-auto">
      <div className="my-auto w-full flex flex-col items-center py-10 sm:py-16 px-4">
        <div className="z-10 w-full max-w-lg mx-auto flex flex-col items-center gap-8 sm:gap-10">

          <div className="animate-fade-in-up flex flex-col items-center text-center gap-5 sm:gap-6">
            <div className="relative flex flex-col items-center justify-end">
              <div className="w-40 h-40 sm:w-44 sm:h-44 relative overflow-hidden flex items-end justify-center rounded-t-full">
                <Image
                  src="/tristan-photo.png"
                  alt="Tristan Martin Portrait"
                  fill
                  sizes="(max-width: 640px) 160px, 176px"
                  className="object-cover object-bottom"
                  priority
                  draggable={false}
                />
              </div>
              <div className="w-44 sm:w-52 h-[2px] bg-[#ea580c] relative z-10"></div>
            </div>

            <div className="flex flex-col gap-3 px-4 items-center">
              <h1 ref={titleRef} className="text-4xl font-serif text-[#1A1A1A] font-normal leading-tight mt-1 sm:mt-2">
                Hi, I&apos;m Tristan<span className="text-[#ea580c]">.</span>
              </h1>
              <p
                className="text-sm text-[#666666] font-body leading-tight flex flex-col gap-6 text-center transition-opacity duration-300"
                style={bioWidth ? { maxWidth: bioWidth, opacity: 1 } : { opacity: 0 }}
              >
                <span ref={firstBioRef}>Creative operations builder and analog photographer based in Canada.</span>
                <span style={firstLineWidth ? { maxWidth: firstLineWidth, margin: '0 auto' } : {}}>
                  Currently building new tools for the AE industry.
                </span>
              </p>
            </div>
          </div>

          <motion.div
            ref={listRef}
            className="w-full max-w-sm flex flex-col gap-1"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            role="list"
          >
            {visibleApps.map((app) => (
              <div key={app.href} role="listitem">
                <AppMark
                  app={app}
                  open={app.href === activeHref}
                  onToggle={() =>
                    setActiveHref((current) => (current === app.href ? null : app.href))
                  }
                />
              </div>
            ))}
          </motion.div>

          <div className="flex flex-col items-center gap-1 text-center pt-2">
            <p className="text-[10px] sm:text-xs font-body tracking-widest text-[#666666] opacity-60">tristan martin © {new Date().getFullYear()}</p>
            <a href="mailto:hello@tristanmartin.ca" className="text-[10px] sm:text-xs font-body tracking-widest text-[#666666] opacity-60 hover:opacity-100 hover:text-[#ea580c] transition-all">
              hello@tristanmartin.ca
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
