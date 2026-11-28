// Natural pixel sizes of the item photos (generated; used so plinth tiles never upscale a photo).
export const imageSizes: Record<string, [number, number]> = {
  "/images/solutions/2026/main-build-for-you.webp": [2048, 768],
  "/images/solutions/2026/main-event-branding.webp": [2048, 768],
  "/images/solutions/2026/main-recognition.webp": [2048, 768],
  "/images/solutions/2026/main-brand-experience.webp": [2048, 768],
  "/images/solutions/2026/awards.webp": [1122, 1402],
  "/images/solutions/2026/banners.webp": [1122, 1402],
  "/images/solutions/2026/branded-merchandise.webp": [1122, 1402],
  "/images/solutions/2026/conference-kits.webp": [1122, 1402],
  "/images/solutions/2026/custom-packaging.webp": [1122, 1402],
  "/images/solutions/2026/event-branding.webp": [1122, 1402],
  "/images/solutions/2026/executive-gifts.webp": [1122, 1402],
  "/images/solutions/2026/festive-kits.webp": [1122, 1402],
  "/images/solutions/2026/id-cards.webp": [1122, 1402],
  "/images/solutions/2026/lanyards.webp": [1122, 1402],
  "/images/solutions/2026/lifestyle-utility-products.webp": [1122, 1402],
  "/images/solutions/2026/medals.webp": [1122, 1402],
  "/images/solutions/2026/name-badges.webp": [1122, 1402],
  "/images/solutions/2026/occasional-kits.webp": [1122, 1402],
  "/images/solutions/2026/office-branding.webp": [1122, 1402],
  "/images/solutions/2026/personalised-merchandise.webp": [1122, 1402],
  "/images/solutions/2026/plaques.webp": [1122, 1402],
  "/images/solutions/2026/premium-gift-hampers.webp": [1122, 1402],
  "/images/solutions/2026/standees.webp": [1122, 1402],
  "/images/solutions/2026/swag-boxes.webp": [1122, 1402],
  "/images/solutions/2026/trophies.webp": [1122, 1402],
  "/images/solutions/2026/welcome-kits.webp": [1122, 1402],
};

export function sizeOf(src: string): [number, number] {
  return imageSizes[src] ?? [480, 480];
}
