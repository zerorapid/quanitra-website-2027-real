# Quantira Technologies website

Run `npm ci` then `npm run dev`. Run `npm run lint`, `npm test`, and `npm run build` before deployment.

## Publishing

Set `SITE_URL` to the public origin and rebuild. Without it the build is a staging preview, sends a noindex tag, and blocks crawlers. A configured build emits per-route HTML, a sitemap, robots.txt, legacy redirects, and 404.html. Serve each route's directory index and use 404.html with an HTTP 404 for unknown URLs. Apply the generated `_redirects` rules on hosts that support that file, or configure the same 301 mappings on the hosting service. Avoid a catch-all rule that serves the homepage HTML for every URL. Each generated HTML page includes its rendered content and React attaches the interactive controls in the browser.

## Adding media

Put photos and videos in `public/media/`, brand files in `public/brand/`, and illustrations or icons in `public/assets/`. If the GitHub web uploader rejects a large batch, use GitHub Desktop or a terminal in your existing repository checkout instead; do not replace or re-clone your project. Stage only the media folder so your code changes stay untouched:

```sh
git status
git add public/media
git commit -m "Add website media"
git push
```

GitHub blocks regular Git files larger than 100 MB; use Git LFS for those files.

## Company inputs to review before launch

| Where to edit | Provide or confirm |
|---|---|
| `src/data/companyAssets.ts` | Replacement hero poster, background video, showreel, office photo and studio videos, English WebVTT captions for meaningful audio, a careers inbox, directions URL, CIN, and named grievance contact. Current visuals stay in place until replaced. Put new files under `public/` and use root-relative paths. |
| `src/data/siteData.ts` | Official brand, public email, address, verified social profiles, partner marks and permission to publish, and evidence for headcount, delivery and outcome claims. |
| `src/data/aboutData.ts` | Real founder and team headshots, bios and titles, confirmed incorporation and relaunch history, and verified credentials. |
| `src/data/servicesData.ts`, `src/data/galleryData.ts` | Approved project imagery, confirmed service scope and price currency, real studio and client photos, accurate locations and captions. Concept images are placeholders for actual office and project photography. |
| `src/data/caseStudiesData.ts`, `src/data/reviewsData.ts` | Approved clients, logos, quotes and metrics. Add video IDs and thumbnails only when they match the named story and you have permission to publish them. |
| `src/data/blogsData.ts`, `src/data/careersData.ts` | Approved author photos and bylines, real vacancy details, hiring deadlines in Hyderabad time, and recruiting contact. |
| `src/data/legalData.ts` | Confirm effective dates, data collection, hosting, retention and contact details with the company. Publish approved terms and privacy wording before taking submissions. |
| `public/brand/`, `src/utils/siteSeo.ts` | The favicon and share card use the supplied Quantira logo. Check search and social previews on the deployed origin. |

## Illustrative photography

The workplace and café placeholders in `src/data/stockPhotos.ts` use these Unsplash photos. The people shown in these photos are illustrative.

- [Annie Spratt — team workspace](https://unsplash.com/photos/sittin-people-beside-table-inside-room-hCb3lIB8L8E)
- [Vitaly Gariev — office collaboration](https://unsplash.com/photos/two-colleagues-collaborating-on-a-project-at-a-laptop-tRvuRPE8cr4) and [screen review](https://unsplash.com/photos/two-colleagues-collaborating-on-a-computer-screen-0xvyG-lW0oE)
- [Andrew Neel — laptop in a café](https://unsplash.com/photos/woman-working-on-laptop-in-workspace-QLqNalPe0RA)
- [Eric Anderson — café coworking](https://unsplash.com/photos/people-working-on-laptops-in-a-cozy-cafe-ZwzB7C8lPDI)
- [Blake Wisz — laptop and coffee](https://unsplash.com/photos/person-using-macbook-pro-on-brown-wooden-table-7weXfu_XTSw)

## Forms and CRM

The contact page prepares a prefilled email enquiry and gives visitors a copyable draft. Visitors send it from their email app. Direct email links are also available. Recruitment uses a configured email for currently open jobs. Newsletter signup is hidden. When a CRM, applicant system, or mailing provider is ready, connect each workflow to its destination and verify end-to-end delivery before showing a success confirmation. Update the corresponding privacy disclosures and retention details at the same time.

Culture gallery photo credits for the temporary group and candid imagery.

- [Office group by Vitaly Gariev](https://unsplash.com/photos/diverse-group-of-professionals-standing-together-indoors-q1jHh0MWTFk)
- [Shared meal by Priscilla Du Preez](https://unsplash.com/photos/people-sitting-in-front-of-table-talking-and-eating-W3SEyZODn8U)
- [Office event by Thriday](https://unsplash.com/photos/a-group-of-people-standing-in-an-office-a-AwK1fknHU)
- [Coffee break by Azwedo](https://unsplash.com/photos/a-group-of-men-standing-next-to-each-other-in-a-room-FhMYB8g-ar4)

Footer brand icons are from [Nucleo’s free Social Media Icons](https://nucleoapp.com/social-media-icons). Replace the temporary platform URLs in `src/data/siteData.ts` with official profile URLs and remove their placeholder flags.
