import type { Photo } from "./photos";

// Server Component shared by the modal and the full page so both render the same markup.
export function PhotoFigure({ photo }: { photo: Photo }) {
  return (
    <figure>
      {/* TODO: Replace with next/image (Section 3 Lesson 4) */}
      {/* biome-ignore lint/performance/noImgElement: intentional optimization exercise */}
      <img
        src={photo.src}
        alt={photo.alt}
        className="aspect-[4/3] w-full rounded-lg object-cover"
      />
      <figcaption className="mt-3">
        <p className="font-semibold">{photo.alt}</p>
        <p className="text-muted-foreground text-sm">
          Photo by {photo.photographer}
        </p>
      </figcaption>
    </figure>
  );
}
