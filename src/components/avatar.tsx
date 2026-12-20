import Image from "next/image";
import { profile } from "@/data/profile";

const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .join("")
  .slice(0, 2);

/** Your photo if `profile.image` is set, otherwise a monogram tile. */
export function Avatar({
  size,
  className = "",
  rounded = "rounded-2xl",
  priority = false,
}: {
  size: number;
  className?: string;
  rounded?: string;
  priority?: boolean;
}) {
  if (profile.image) {
    return (
      <Image
        src={profile.image}
        alt={profile.name}
        width={size}
        height={size}
        priority={priority}
        className={`${rounded} object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={profile.name}
      className={`relative grid place-items-center overflow-hidden ${rounded} bg-[#0a0a0a] font-semibold text-white ring-1 ring-white/10 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      <span className="relative tracking-tight">{initials}</span>
    </div>
  );
}
