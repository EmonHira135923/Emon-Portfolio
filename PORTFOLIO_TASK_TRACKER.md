# Portfolio Requirements Audit

Audited against the current source and the running pages. Source code was not changed; this file is the only audit deliverable.

| # | Requirement | Status | Proof (file/page) | What remains |
|---|---|---|---|---|
| 1 | Responsive navbar with access to all sections | Done | `src/Componets/Shared/Navvar.tsx`; `/`, `/about`, `/projects`, `/blog`, `/contact` | No known gap. About remains a direct page link; Skills, Education and Experience are in its keyboard-operable dropdown. |
| 2 | Designation, introduction and professional photo | Done | `src/Componets/AllPages/Hero.tsx`; live homepage | No known gap; the live portrait loaded during the page check. |
| 3 | Resume view and download buttons | Partial | `src/Componets/AllPages/Hero.tsx`; live homepage | Both buttons target Google Drive and each endpoint returned HTTP 200 to a HEAD request. Confirm Drive access and test the actual new-tab view and one-click download. |
| 4 | GitHub, LinkedIn, Twitter and Facebook links | Done | `src/Componets/Shared/Navvar.tsx`; `src/Componets/Shared/Footer.tsx` | All four links are present. Their external profile destinations were not individually opened. |
| 5 | Programming journey, preferred work, hobbies and personality | Partial | `src/Componets/AllPages/About.tsx` | Journey, hobbies and personality traits are stated. The kind of work enjoyed is only implied; make it explicit using owner-provided wording. |
| 6 | Graphical skills grouped into Frontend, Backend and Tools | Done | `src/Componets/AllPages/SkillsOverview.tsx`; `src/data/skills.ts` | No known gap. |
| 7 | Education details above HSC, if applicable | Done | `src/Componets/AllPages/About.tsx`; `src/data/education.ts` | Diploma and B.Sc. details are displayed; B.Sc. is labeled expected. Personal dates and credentials were not independently verified. |
| 8 | Experience, if applicable | Partial | `src/Componets/AllPages/About.tsx`; `src/data/experience.ts`; `src/Componets/AllPages/Hero.tsx` | Experience entries are displayed, but the Hero says the Omni Katalyst role is current while its data has `current: false` and an end date. Confirm the employment status and align the text. |
| 9 | 2–3 project cards and detail pages with requested information | Done | `src/Componets/AllPages/Projectcard.tsx`; `src/app/projects/[id]/page.tsx`; `src/data/projects.ts`; `/projects/fs-01`, `/projects/fs-02`, `/projects/fs-03` | The three Recent Projects link to data-backed detail pages with the requested fields. |
| 10 | Email, phone and WhatsApp | Done | `src/Componets/AllPages/Contact.tsx`; `/contact` | Correct mailto, tel and WhatsApp hrefs are present. The WhatsApp number matches `+8801817516654`. |
| 11 | Footer | Done | `src/Componets/Shared/Footer.tsx` | Footer and quick links are present. |
| 12 | Blog with at least two real-life stories | Done | `src/app/blog/page.tsx`; `src/app/blog/[id]/page.tsx`; `src/data/blog.ts`; `/blog` | Two stories and their detail routes render. Their real-world accuracy is based on the supplied portfolio content, not independently verified. |
| 13 | Responsive, professional presentation across device sizes | Done | `src/app/globals.css`; page components; `/`, `/about`, `/projects`, `/contact`, `/blog` | Checked these routes at browser viewport widths 384, 656, 1024 and 1440 px; all returned 200 with no horizontal overflow. The dark visual style is present. |
| 14 | A unique section that makes the portfolio stand out | Done | `src/Componets/AllPages/AskPortfolioSection.tsx`; `src/Componets/AllPages/AskPortfolioTerminal.tsx`; `src/data/` | Clickable terminal prompts are data-backed. Projects, Education and Blog answers were exercised. |
| 15 | Video resume under two minutes with the requested content | Partial | `src/Componets/AllPages/VideoResumeSection.tsx`; `src/data/video.ts`; `/#video-resume` | The section currently shows “Video resume coming soon”; `videoUrl` is empty. Provide a real video under two minutes covering the required topics. |

## Live deployment

The deployed site responded at [https://emon-portfolio-seven.vercel.app/](https://emon-portfolio-seven.vercel.app/). No deployment change was needed for this audit.

## Broken links and missing routes

- No broken in-app navigation link was confirmed among the routes checked. `/`, `/about`, `/projects`, `/contact`, `/blog`, and both blog story routes returned HTTP 200. An unknown blog ID returns the expected 404.
- The three Recent Projects have detail routes; an invalid project ID returns HTTP 404.

## Placeholders and content to confirm

- Video Resume is a placeholder until a real video URL is supplied.
- Resume buttons use Google Drive URLs rather than a local `public/resume.pdf`; verify that the file is accessible and the download behaves as intended.
- About Me does not explicitly identify the kind of work enjoyed.
- The current-role wording in the Hero conflicts with the Omni Katalyst experience record; confirm which status is accurate.

## Not fully tested

- Google Drive resume links were checked for HTTP 200 responses only; browser viewing and downloading were not exercised.
- Social profile, project source/live-demo destinations and every project image were not individually opened. The three Recent Projects images loaded during the live homepage check.
- During the local production-page checks, Next.js timed out fetching several remote `i.ibb.co.com` images. This may be environment/network-related; verify the remaining images from the deployed site.
- The Contact form was not submitted; successful delivery depends on its external email service.
- The video duration and required spoken content cannot be checked until a video is provided.

## Remaining work, in priority order

1. Provide and verify the actual video resume, keeping it under two minutes and covering the required topics.
2. Confirm Google Drive permissions and test both resume actions end to end.
3. Confirm the Omni Katalyst dates/status and state the preferred kind of work in About Me.
4. Open and verify all external social/project destinations; submit a test Contact form if the email service is available.
