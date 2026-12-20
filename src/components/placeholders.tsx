import Image from "next/image";
import { ImageSquareIcon } from "@phosphor-icons/react/ssr";
import type { Picture, Project } from "@/data/profile";

/** A screenshot of the project, or a mock browser window until you add one. */
export function ProjectPreview({
  project,
  className = "",
  sizes = "(min-width: 1024px) 30vw, 90vw",
}: {
  project: Project;
  className?: string;
  sizes?: string;
}) {
  const { hue } = project;
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line bg-surface-2 ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/80 px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 h-2 w-24 rounded-full bg-white/15" />
      </div>
      {project.image ? (
        <div className="relative aspect-[16/10]">
          <Image src={project.image} alt={project.title} fill sizes={sizes} className="object-cover" />
        </div>
      ) : (
        <div
          className="relative flex aspect-[16/10] flex-col justify-end p-4 text-white"
          style={{
            background: `radial-gradient(120% 90% at 85% 0%, hsl(${hue} 85% 62% / .55), transparent 60%), linear-gradient(160deg, hsl(${hue} 45% 16%), hsl(${hue + 30} 40% 8%))`,
          }}
          aria-hidden
        >
          <span className="absolute top-3 right-3 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium tracking-wide backdrop-blur">
            {project.year}
          </span>
          <span className="text-[clamp(1.1rem,2.2vw,1.6rem)] leading-tight font-semibold tracking-tight">
            {project.title}
          </span>
          <span className="mt-1 text-[12px] text-white/70">{project.tagline}</span>
          <span className="mt-3 flex gap-1.5">
            <span className="h-1.5 w-10 rounded-full bg-white/70" />
            <span className="h-1.5 w-6 rounded-full bg-white/30" />
          </span>
        </div>
      )}
    </div>
  );
}

/** A photo, or a soft gradient tile with its caption until you add one. */
export function PictureFill({
  picture,
  sizes,
  fit = "cover",
}: {
  picture: Picture;
  sizes: string;
  /** "contain" shows the whole photo, for the enlarged view. */
  fit?: "cover" | "contain";
}) {
  if (picture.image) {
    return (
      <Image
        src={picture.image}
        alt={picture.caption}
        fill
        sizes={sizes}
        className={fit === "cover" ? "object-cover" : "object-contain"}
        style={fit === "cover" && picture.focus ? { objectPosition: picture.focus } : undefined}
      />
    );
  }
  const { hue } = picture;
  return (
    <div
      aria-hidden
      className="absolute inset-0 grid place-items-center"
      style={{
        background: `radial-gradient(90% 70% at 20% 10%, hsl(${hue} 90% 75% / .9), transparent 60%), linear-gradient(150deg, hsl(${hue} 70% 55%), hsl(${hue + 40} 55% 30%))`,
      }}
    >
      <ImageSquareIcon size={34} weight="duotone" className="text-white/70" />
    </div>
  );
}
