import { notFound } from "next/navigation";
import { PhotoFigure } from "../../../_lib/photo-figure";
import { PhotoModal } from "../../../_lib/photo-modal";
import { getPhoto } from "../../../_lib/photos";

// Intercepted route: only used on client-side navigation from within /gallery.
export default async function PhotoModalPage({
  params,
}: PageProps<"/gallery/photo/[id]">) {
  const { id } = await params;
  const photo = getPhoto(id);
  if (!photo) notFound();

  return (
    <PhotoModal title={photo.alt}>
      <PhotoFigure photo={photo} />
    </PhotoModal>
  );
}
