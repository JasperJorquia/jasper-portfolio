import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { PageHeader } from "@/components/page-header";
import { PictureFill } from "@/components/placeholders";
import { pictures } from "@/data/profile";

export const metadata: Metadata = { title: "Pictures" };

export default function PicturesPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Pictures"
        title="Life outside the editor."
        subtitle="Workshops, company visits and community outreach. Tap any picture to read the story behind it."
      />
      <section className="frame">
        <Gallery
          pictures={pictures}
          fills={pictures.map((pic) => (
            <PictureFill key={pic.caption} picture={pic} sizes="(min-width: 1280px) 40vw, (min-width: 640px) 45vw, 95vw" />
          ))}
          views={pictures.map((pic) => (
            <PictureFill key={pic.caption} picture={pic} fit="contain" sizes="(min-width: 768px) 38rem, 94vw" />
          ))}
        />
      </section>
    </div>
  );
}
