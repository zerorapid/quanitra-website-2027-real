import { STOCK_PHOTOS } from "./stockPhotos.ts";
// Fill these with approved company details and root-relative files in public/.
// Current site media remains in place until you supply the replacements.
export const COMPANY_ASSETS = {
  // Replace with a wide photo of your real team or workspace and a short landscape MP4.
  heroPhoto: "/src/assets/images/hero_enterprise_systems_1797338291528.jpg",
  heroVideo: "/media/dZ7Np8G3nY27Y0Ap2gjjsQUgi9E.mp4",
  showreel: "/media/dZ7Np8G3nY27Y0Ap2gjjsQUgi9E.mp4",
  showreelCaptions: "",
  // Replace with an actual Hyderabad office photo and footage of the team working.
  studioPhoto: STOCK_PHOTOS.office.src,
  studioReel: "/media/aK3yf4leHbwCvFMI1naodryHgU.mp4",
  aboutReel: "/media/T9u5t7MR2t9wQL1wnkb9AQkXlHk.mp4",
  servicesReel: "/media/aK3yf4leHbwCvFMI1naodryHgU.mp4",
  studioReelCaptions: "",
  careersEmail: "",
  mapUrl: "",
  corporateIdentityNumber: "",
  grievanceContactName: "",
  shareImage: "/brand/share.png",
  shareImageAlt: "Quantira Technologies",
};

// Playback variants are keyed by the source file so a replacement always uses its own footage.
export const BACKGROUND_VIDEO_VARIANTS: Readonly<Record<string, string>> = {
  "/media/dZ7Np8G3nY27Y0Ap2gjjsQUgi9E.mp4": "/media/quantira-hero-background-web.mp4",
};
