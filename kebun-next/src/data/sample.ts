export type Category = { id: number; name: string };
export type Plant = {
  id: number;
  name: string;
  categoryId: number;
  description?: string;
  image?: string;
  qrcode?: string;
};

export const categories: Category[] = [
  { id: 1, name: "Sayur" },
  { id: 2, name: "Buah" },
];

export const plants: Plant[] = [
  {
    id: 1,
    name: "Tomat",
    categoryId: 2,
    description: "Tanaman buah berwarna merah kaya vitamin C",
    image: "/images/logo_kementan.png",
    qrcode: "/storage/qrcodes/plant-2.png",
  },
  {
    id: 2,
    name: "Bayam",
    categoryId: 1,
    description: "Sayuran hijau kaya zat besi",
    image: "/images/logo_brmp.png",
    qrcode: "/storage/qrcodes/plant-2.png",
  },
];

