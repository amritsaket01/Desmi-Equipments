# Desmi Equipments website

## Local development

1. Install Node.js and PostgreSQL.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to your PostgreSQL connection string.
3. Install dependencies with `npm ci`.
4. Create or update the database schema with `npx drizzle-kit push`.
5. Start the development server with `npm run dev`.

Run `npm run typecheck`, `npm run lint`, and `npm run build` before deployment.
The enquiry and health API routes need a reachable PostgreSQL database at runtime;
the public pages can still be built without `DATABASE_URL`.

## Optional videos

Add company-supplied videos under `public/videos/` using these filenames:

- `desmi-hero.mp4` or `desmi-hero.webm` for the optional homepage hero video.
- `desmi-plant-tour.mp4` for the plant-tour button and modal.
- `laser-cutting.mp4`, `cnc-bending.mp4`, `industrial-welding.mp4`, or
  `enclosure-welding.mp4` for the optional shop-floor reel.

The site does not use stock video. Keep videos compressed and provide a poster
image where applicable.
