const FULL_BLEED_PHOTOS = new Set([
  "plant_bright.jpg",
  "arch_bright.jpg",
  "mill_operations.jpg",
  "lab_testing.jpg",
  "aboutcement.jpg",
  "aboutcement1.jpg",
]);

export function getProductImage(image) {
  if (!image) {
    return { src: "/images/plant_bright.jpg", isPhoto: true };
  }
  if (image.startsWith("http")) {
    return { src: image, isPhoto: false };
  }
  const src = `/images/${image}`;
  const isPhoto = FULL_BLEED_PHOTOS.has(image);
  return { src, isPhoto };
}
