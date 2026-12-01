import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoFigure } from "../../_lib/photo-figure";
import { getPhoto, photos } from "../../_lib/photos";

export function generateStaticParams() {
  return photos.map((photo) => ({ id: photo.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/gallery/photo/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: getPhoto(id)?.alt ?? "Photo" };
}

// Full page: rendered on direct visits, refreshes, and shared links (no interception).
export default async function PhotoPage({
  params,
}: PageProps<"/gallery/photo/[id]">) {
  const { id } = await params;
  const photo = getPhoto(id);
  if (!photo) notFound();

  return (
    <main className="mx-auto max-w-3xl p-8">
      <Link
        href="/gallery"
        className="mb-6 inline-block text-blue-600 text-sm hover:underline"
      >
        ← Back to gallery
      </Link>
      <PhotoFigure photo={photo} />
    </main>
  );
}
