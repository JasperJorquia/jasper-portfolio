import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { BrickBackdrop } from "@/components/brick-backdrop";
import { BrickTrail } from "@/components/brick-trail";
import { Sidebar } from "@/components/sidebar";
import { profile } from "@/data/profile";
import "./globals.css";

// Poppins isn't a variable font, so load only the weights the site uses.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} · Portfolio`,
    template: `%s · ${profile.name}`,
  },
  description: profile.intro,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

// Applies the saved theme and motion setting before first paint (no flash).
const prefsScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.setAttribute("data-theme",t);var m=localStorage.getItem("motion");if(m)d.setAttribute("data-motion",m)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition focus:translate-y-0"
        >
          Skip to content
        </a>
        <BrickBackdrop />
        <Backdrop />
        <div className="relative lg:flex">
          <Sidebar />
          <main id="main" className="min-w-0 flex-1 px-4 pt-6 pb-16 sm:px-8 lg:px-10 lg:pt-10 xl:px-14">
            <div className="mx-auto max-w-[88rem]">{children}</div>
          </main>
        </div>
        <BrickTrail />
      </body>
    </html>
  );
}

/* Faint sweeping curves behind everything, like the reference. */
function Backdrop() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-0 h-full w-full text-ink opacity-[0.06]"
      preserveAspectRatio="none"
      viewBox="0 0 1440 900"
      fill="none"
    >
      <path d="M-40 120C260 60 420 340 380 620S620 980 900 860" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1480 40C1200 160 1120 60 980 220S1060 620 1480 560" stroke="currentColor" strokeWidth="1.5" />
      <path d="M560 -40c120 160 40 240 220 300s260 20 300 180" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
