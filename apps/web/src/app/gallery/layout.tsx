import type { ReactNode } from "react";

// `modal` is the @modal parallel route slot; it renders on top of the gallery.
export default function GalleryLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
