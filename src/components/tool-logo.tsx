import { OpenAiLogoIcon } from "@phosphor-icons/react/ssr";
import type { ToolName } from "@/data/profile";

/**
 * Small, simplified brand marks for "My workflow tools". They're drawn to read
 * well at 20–24px; swap in official SVGs from each brand's press kit if you want.
 */
export function ToolLogo({ name, size = 22 }: { name: ToolName; size?: number }) {
  const common = { width: size, height: size, "aria-hidden": true } as const;

  switch (name) {
    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path
            fill="#0a7acc"
            d="M17.2 1.8 22 4.1v15.8l-4.8 2.3-9.4-8.6-4.1 3.1L2 16V8l1.7-.7 4.1 3.1 9.4-8.6Zm.1 5.6L11.6 12l5.7 4.6V7.4ZM3.9 9.4v5.2L6.6 12 3.9 9.4Z"
          />
        </svg>
      );
    case "Gemini":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <defs>
            <linearGradient id="gemini-g" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1c7df2" />
              <stop offset="0.55" stopColor="#7b6cf6" />
              <stop offset="1" stopColor="#e87a8f" />
            </linearGradient>
          </defs>
          <path
            fill="url(#gemini-g)"
            d="M12 2c.6 5.3 4.7 9.4 10 10-5.3.6-9.4 4.7-10 10-.6-5.3-4.7-9.4-10-10 5.3-.6 9.4-4.7 10-10Z"
          />
        </svg>
      );
    case "Codex":
      return <OpenAiLogoIcon size={size} weight="fill" aria-hidden />;
    case "Claude Code":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <g stroke="#d97757" strokeWidth="2.2" strokeLinecap="round">
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
              <line
                key={deg}
                x1="12"
                y1="12"
                x2="12"
                y2={i % 2 ? 4.2 : 2.4}
                transform={`rotate(${deg} 12 12)`}
              />
            ))}
          </g>
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path fill="#f24e1e" d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5Z" />
          <path fill="#ff7262" d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2Z" />
          <path fill="#a259ff" d="M8.5 8.5H12V15H8.5a3.25 3.25 0 0 1 0-6.5Z" />
          <circle fill="#1abcfe" cx="15.5" cy="11.75" r="3.25" />
          <path fill="#0acf83" d="M8.5 15H12v3.25A3.25 3.25 0 1 1 8.5 15Z" />
        </svg>
      );
    case "Canva":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <defs>
            <linearGradient id="canva-g" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00c4cc" />
              <stop offset="1" stopColor="#7d2ae8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10.5" fill="url(#canva-g)" />
          <path
            fill="none"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            d="M15.4 9.2A4.2 4.2 0 1 0 15.6 15"
          />
        </svg>
      );
    case "Harness":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#0b1f3a" />
          <path stroke="#00ade4" strokeWidth="2.4" strokeLinecap="round" d="M8 7v10M16 7v10M8 12h8" />
        </svg>
      );
  }
}
