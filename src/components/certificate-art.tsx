import Image from "next/image";
import { SealCheckIcon } from "@phosphor-icons/react/ssr";
import type { Certificate } from "@/data/profile";

/**
 * The certificate itself: its photo or scan when `image` is set, otherwise a
 * drawn certificate. Fills its (relatively positioned) parent.
 */
export function CertificateArt({
  cert,
  sizes,
  fit = "cover",
  priority = false,
}: {
  cert: Certificate;
  sizes: string;
  fit?: "cover" | "contain";
  priority?: boolean;
}) {
  if (cert.image) {
    return (
      <Image
        src={cert.image}
        alt={`${cert.title} certificate`}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        className={`pointer-events-none ${fit === "cover" ? "object-cover" : "object-contain"}`}
      />
    );
  }

  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col items-center justify-center bg-[#fbf8f1] p-[6%] text-center text-[#1d2433]"
      style={{ containerType: "inline-size" }}
    >
      <div className="absolute inset-[3%] rounded-[1cqw] border-[0.4cqw] border-double border-[#b8975a]" />
      <p className="text-[1.8cqw] font-semibold tracking-[0.4em] text-[#8a6d3b] uppercase">Certificate of completion</p>
      <p className="mt-[3cqw] text-[1.8cqw] text-[#5b6170]">This certifies that</p>
      <p className="mt-[1cqw] text-[5.5cqw] leading-none font-bold tracking-tight">Jasper Lim</p>
      <div className="mt-[2cqw] h-px w-1/2 bg-[#b8975a]" />
      <p className="mt-[2cqw] text-[1.8cqw] text-[#5b6170]">has successfully completed</p>
      <p className="mt-[1cqw] text-[3.4cqw] leading-tight font-semibold">{cert.title}</p>
      <div className="mt-[5cqw] flex w-3/4 items-end justify-between text-[1.6cqw] text-[#5b6170]">
        <span className="flex flex-col items-center">
          <span className="font-semibold text-[#1d2433]">{cert.issuer}</span>
          <span className="mt-[0.5cqw] h-px w-[16cqw] bg-[#5b6170]" />
          Issued by
        </span>
        <SealCheckIcon weight="fill" className="size-[7cqw] text-[#b8975a]" />
        <span className="flex flex-col items-center">
          <span className="font-semibold text-[#1d2433]">{cert.date}</span>
          <span className="mt-[0.5cqw] h-px w-[16cqw] bg-[#5b6170]" />
          Date
        </span>
      </div>
    </div>
  );
}
