export type AppItem = {
  href: string;
  title: string;
  subtitle: string;
  description: string;
  logoSrc: string;
  hidden?: boolean;
};

export const apps: AppItem[] = [
  {
    href: "https://aerrow.ca",
    title: "Aerrow",
    subtitle: "A/E Software",
    description:
      "Operations software for Canadian architecture and engineering firms. Built alongside architects.",
    logoSrc: "/aerrow-logo.png",
    hidden: true,
  },
  {
    href: "https://runmore.run",
    title: "Runmore",
    subtitle: "Race Training",
    description:
      "A training journal where users can enter their own training plan to log and track progress towards race day.",
    logoSrc: "/rm-logo.png",
    hidden: true,
  },
  {
    href: "https://spatiallog.ca",
    title: "Spatial Log",
    subtitle: "Film Journal",
    description:
      "A film journal to log my photos and share them sans algorithm.",
    logoSrc: "/sl-logo-bl.png",
  },
  {
    href: "https://linkedin.com/in/tristan-martin-ca",
    title: "LinkedIn",
    subtitle: "Career",
    description: "Professional network and profile.",
    logoSrc: "/li-logo-bl.png",
  },
  {
    href: "https://instagram.com/_tristan.martin_",
    title: "Instagram",
    subtitle: "Socials",
    description: "Photographs and day to day life.",
    logoSrc: "/ig-logo-bl.png",
  },
];

export const visibleApps = apps.filter((app) => !app.hidden);
