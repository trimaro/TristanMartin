"use client";

import { AnimatePresence, motion } from "framer-motion";
import AppLogo from "@/components/AppLogo";
import type { AppItem } from "@/data/apps";

interface AppMarkProps {
  app: AppItem;
  open: boolean;
  onToggle: () => void;
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function AppMark({ app, open, onToggle }: AppMarkProps) {
  return (
    <motion.div
      variants={itemVariants}
      layout
      className={`rounded-2xl transition-colors duration-300 ${
        open ? "bg-white" : "bg-transparent hover:bg-white"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center gap-4 px-4 py-3.5 sm:py-4 bg-transparent border-0 cursor-pointer text-left outline-none"
      >
        <span className={`flex-shrink-0 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-55"}`}>
          <AppLogo src={app.logoSrc} size={32} />
        </span>
        <span className="flex-1 min-w-0 flex flex-col gap-0.5">
          <span className="font-serif text-[17px] sm:text-lg text-[#1A1A1A] leading-tight tracking-tight">
            {app.title}
          </span>
          <span className="font-body text-[9px] tracking-[0.18em] uppercase text-[#666666]">
            {app.subtitle}
          </span>
        </span>
        <span
          aria-hidden
          className={`flex-shrink-0 w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
            open ? "bg-[#ea580c]" : "bg-black/15"
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5">
              <p className="font-body text-xs sm:text-sm text-[#666666] leading-relaxed text-left">
                {app.description}
              </p>
              <a
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-end gap-1.5 font-body text-xs tracking-[0.14em] uppercase text-[#ea580c] hover:opacity-70 focus-visible:opacity-70 transition-opacity outline-none"
              >
                Open
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M3 7h8M8 3.5 11.5 7 8 10.5"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
