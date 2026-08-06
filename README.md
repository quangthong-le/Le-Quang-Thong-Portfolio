# Le Quang Thong Portfolio

A project-led portfolio for Le Quang Thong, an SEO Specialist working across search research, content planning, WordPress publishing, and multi-site website operations.

## Requirements

- Node.js 24 LTS
- npm with lockfile support

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Routes

The portfolio uses the Next.js App Router. The homepage is available at `/`, and case studies are served by the reusable route in `app/work/[slug]/page.tsx`.

The current project routes are:

- `/work/pro-caphe`
- `/work/multi-site-seo-growth`
- `/work/wordpress-ecommerce-deployment`

## Personal information

Personal details, contact fields, experience, capabilities, education, languages, navigation, and non-project homepage copy are stored in:

```text
src/content/site.ts
```

The `phone` and `resumeUrl` fields are optional. Set either value to `undefined` to hide it. Social navigation is rendered only when a valid URL has been added to `socialLinks`.

Set the production URL through `NEXT_PUBLIC_SITE_URL` before a production deployment, using a complete HTTPS origin such as `https://portfolio.example.com`. Canonical metadata, sitemap URLs, structured-data URLs, and the robots sitemap reference are only added when this value exists.

Homepage capability copy and the curated tool list are also defined in `src/content/site.ts`. Tool logo files live in `public/images/tools/`; add the local asset there, then add its name and public path to `capabilities.tools`.

## Project content

Project data and its TypeScript types are stored in:

```text
src/content/projects.ts
```

Each project record supplies its case-study page and its Selected Work card on the homepage. The three current records use these slugs:

- `pro-caphe`
- `multi-site-seo-growth`
- `wordpress-ecommerce-deployment`

Only add facts, outcomes, tools, and metrics that have been verified. To omit a section, leave its section object out of the `sections` array.

### Add a project

1. Add a new object to the `projects` array in `src/content/projects.ts`.
2. Give it a unique lowercase `slug` separated with hyphens.
3. Add verified summary, responsibilities, case-study sections, media, and alt text.
4. Use paths under `/images/projects/` for local project media.
5. Keep `status: "draft"` until the case study is ready for public access.

### Project images

Project media is stored in:

```text
public/images/projects/
```

Current media files:

- `pro-caphe-before.webp`
- `pro-caphe-after.webp` (2880 × 13888, high-resolution display asset)
- `pro-caphe-site-structure.webp`
- `pro-caphe-content-plan.webp`
- `facingforward-homepage.webp`
- `gsc-site-01.webp`
- `gsc-site-02.webp`
- `gsc-site-03.webp`
- `gsc-site-04.webp`
- `gsc-site-05.webp`
- `gsc-site-06.webp`
- `current-portfolio-reference.png`

`current-portfolio-reference.png` is an internal visual reference. It is not rendered on the public portfolio.

The raw Google Search Console screenshots intentionally retain visible domain names. The portfolio owner explicitly approved publishing them without cropping, masking, editing, or anonymizing the property selectors. Replace the source images if that approval changes.

To add media to another project:

1. Place the optimized file in `public/images/projects/`.
2. Add its public path to the matching project record, for example `/images/projects/project-cover.webp`.
3. Add a concise, descriptive alt value and an optional caption.
4. Record the source image's pixel `width` and `height` in the image object. These dimensions keep the layout stable and let the expanded view use the original resolution.
5. Check that screenshots remain readable on mobile and in the expanded view.

For screenshots containing interface text, use a source at least twice the largest expected CSS width. Prefer a high-resolution WebP for long captures, and change the filename when replacing an image so browser and Next.js image caches cannot reuse the older low-resolution version. Increasing `quality` cannot restore detail that is missing from a narrow source image.

### Publish a draft

Change:

```ts
status: "draft"
```

to:

```ts
status: "published"
```

Published projects become accessible at `/work/<slug>` and are included in the generated project routes. Draft project URLs return the not-found page.

### Feature a project on the homepage

Set:

```ts
featured: true
```

The project must also use `status: "published"`. Set `featured` to `false` to keep it off the homepage feature list. The property is required by the project type.

## Resume file

The current resume is stored at:

```text
public/cv.pdf
```

Replace that file with a newer PDF while keeping the filename, or update `resumeUrl` in `src/content/site.ts`. Set `resumeUrl` to `undefined` to hide the download link.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

The GitHub Actions workflow in `.github/workflows/ci.yml` runs the same checks on pushes and pull requests.
