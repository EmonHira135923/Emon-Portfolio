# Emon Hossain Hira | Portfolio

**Full Stack Developer | Competitive Programmer**

[Live Portfolio](https://emon-portfolio-seven.vercel.app/) · [Source Code](https://github.com/EmonHira135923/Emon-Portfolio)

I build web applications with TypeScript, Next.js and Node.js, and sharpen my problem-solving through competitive programming in C++. I am a CSE student at BUBT with a Diploma in CSE. My next goal is AI and machine learning.

## Features

- Responsive dark interface with a navbar for every section
- View and download resume
- About, grouped skills, education and experience
- Project cards with detail pages, including challenges and future improvements
- Blog with two personal stories
- **Coding Stats:** live Codeforces data and CodeChef highlights
- Contact form, email, phone and WhatsApp
- Video resume section (video coming soon)

## Featured Projects

| Project | About | Links |
| --- | --- | --- |
| The Daily Jhalokathi | Bengali news portal with an admin dashboard | [Live](https://the-daily-jhalokathi.vercel.app/) · [Code](https://github.com/EmonHira135923/The-Daily-Jhalokathi) |
| Contest Hub Platform | Contest management with role-based dashboards | [Live](https://contest-hub-platform.vercel.app/) · [Code](https://github.com/EmonHira135923/Contest-Hub-Platform) |
| ZapShift | Parcel booking, payment and tracking | [Live](https://zap-shift-project-sooty.vercel.app/) · [Code](https://github.com/EmonHira135923/Zap-Shift-Project) |

## Pages and Sections

| Route | Content |
| --- | --- |
| `/` | Introduction, resume, featured projects, video resume and coding stats |
| `/about` | Programming journey, hobbies, skills, education and experience |
| `/projects` | All projects |
| `/projects/[id]` | Project details |
| `/blog` | Stories |
| `/blog/[id]` | Single story |
| `/contact` | Contact details and form |

## Tech Stack

- Next.js 16 (App Router and Route Handlers)
- React 19 and TypeScript
- Tailwind CSS 4
- React Icons
- EmailJS for the contact form

## Getting Started

```bash
git clone https://github.com/EmonHira135923/Emon-Portfolio.git
cd Emon-Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check code quality |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |

## Project Structure

```text
src/
├── app/          # Pages, layouts and API Route Handlers
├── Componets/    # Page and shared UI components
├── data/         # Typed portfolio content
└── types/        # Shared TypeScript types
```

## Updating Content

Portfolio content lives in typed files under `src/data/`. No database or separate backend is needed.

- **Video resume:** set the YouTube link in `src/data/video.ts`.
- **CodeChef stats:** edit `src/data/codechef.ts` (last updated 26 December 2026).
- **Codeforces stats:** fetched from the public API and revalidated hourly.

## API Routes

| Endpoint | Data |
| --- | --- |
| `GET /api/projects` | Project list |
| `GET /api/projects/[id]` | One project |
| `GET /api/skills` | Skills |
| `GET /api/experience` | Experience |
| `GET /api/education` | Education |

## Connect

[GitHub](https://github.com/EmonHira135923) · [LinkedIn](https://www.linkedin.com/in/emonhossainhira/) · [Twitter/X](https://x.com/hira_bd) · [Facebook](https://www.facebook.com/Emon1359) · [Instagram](https://www.instagram.com/hawladar76/)

**Coding profiles:** [Codeforces](https://codeforces.com/profile/Emon_135923) · [CodeChef](https://www.codechef.com/users/emonhira135923) · [LeetCode](https://leetcode.com/u/EmonHira135923/) · [HackerRank](https://www.hackerrank.com/profile/emonhossainhira1)