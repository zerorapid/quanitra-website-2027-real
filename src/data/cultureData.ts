import { STOCK_PHOTOS } from "./stockPhotos.ts";

// Replace these illustrative photos with approved candid photos of the Quantira team.
export const CULTURE_PHOTOS = [
  {
    src: "/media/unsplash/culture-group.webp",
    alt: "A group of coworkers smiling together in an office hallway",
    layout: "col-span-2 aspect-[3/2] lg:col-span-5 lg:col-start-1 lg:row-span-4 lg:row-start-2",
  },
  {
    src: "/media/unsplash/culture-coffee.webp",
    alt: "Coworkers laughing together on an office coffee break",
    layout: "aspect-[4/5] lg:col-span-4 lg:col-start-6 lg:row-span-4 lg:row-start-1",
  },
  {
    src: "/media/unsplash/culture-event.webp",
    alt: "Small groups chatting at a workplace event",
    layout: "aspect-[4/5] lg:col-span-3 lg:col-start-10 lg:row-span-5 lg:row-start-2",
  },
  {
    ...STOCK_PHOTOS.team,
    layout: "aspect-[4/5] lg:col-span-4 lg:col-start-1 lg:row-span-4 lg:row-start-6",
  },
  {
    src: "/media/unsplash/culture-lunch.webp",
    alt: "A group talking and sharing a meal around a table",
    layout: "aspect-[4/5] lg:col-span-5 lg:col-start-5 lg:row-span-5 lg:row-start-5",
  },
  {
    ...STOCK_PHOTOS.review,
    layout: "col-span-2 aspect-[3/2] lg:col-span-3 lg:col-start-10 lg:row-span-3 lg:row-start-7",
  },
];
