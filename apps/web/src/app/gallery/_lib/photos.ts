export type Photo = {
  id: string;
  src: string;
  alt: string;
  photographer: string;
};

export const photos: Photo[] = [
  {
    id: "1",
    src: "https://picsum.photos/id/1018/800/600",
    alt: "Mountain landscape",
    photographer: "Andrew Ridley",
  },
  {
    id: "2",
    src: "https://picsum.photos/id/1011/800/600",
    alt: "Ocean sunset",
    photographer: "Roberto Nickson",
  },
  {
    id: "3",
    src: "https://picsum.photos/id/1043/800/600",
    alt: "Forest path",
    photographer: "Christian Joudrey",
  },
  {
    id: "4",
    src: "https://picsum.photos/id/1067/800/600",
    alt: "City skyline",
    photographer: "Alexander Shustov",
  },
];

export function getPhoto(id: string): Photo | undefined {
  return photos.find((photo) => photo.id === id);
}
