# Emon Hossain Hira — Portfolio

[Live portfolio](https://emon-portfolio-seven.vercel.app/) ·
[Source code](https://github.com/EmonHira135923/Emon-Portfolio)

**Full Stack Developer | Competitive Programmer**

I build web applications with TypeScript, Next.js and Node.js, and sharpen my
problem-solving through competitive programming in C++. I am a CSE student at
BUBT with a Diploma in CSE; my next goal is AI and machine learning.

## Portfolio pages and sections

| Page or section | What it contains |
| --- | --- |
| [Home](https://emon-portfolio-seven.vercel.app/) | Introduction, portrait, resume actions, social links and featured projects |
| [About](https://emon-portfolio-seven.vercel.app/about) | Background, programming journey, hobbies, education and experience |
| [Skills](https://emon-portfolio-seven.vercel.app/about#skills) | Skills grouped into Frontend, Backend and Tools |
| [Education](https://emon-portfolio-seven.vercel.app/about#education) | Education history |
| [Experience](https://emon-portfolio-seven.vercel.app/about#experience) | Work experience |
| [Projects](https://emon-portfolio-seven.vercel.app/projects) | Project cards with links to live sites and source repositories |
| `/projects/[id]` | Project image, description, tech stack, links, challenges and improvement notes |
| [Blog](https://emon-portfolio-seven.vercel.app/blog) | Two personal learning and education stories: [learning journey](https://emon-portfolio-seven.vercel.app/blog/next-level-learning-journey) and [CSE at BUBT](https://emon-portfolio-seven.vercel.app/blog/diploma-to-bubt-cse) |
| `/blog/[id]` | Individual blog story pages |
| [Video Resume](https://emon-portfolio-seven.vercel.app/#video-resume) | Video resume section; a video URL has not been configured yet |
| [Coding Stats](https://emon-portfolio-seven.vercel.app/#coding-stats) | Codeforces live stats and manually updated CodeChef stats |
| [Contact](https://emon-portfolio-seven.vercel.app/contact) | Email, phone, WhatsApp and contact form |

### Resume links

- [View resume](https://drive.google.com/file/d/1zRbi1kMt7dDfP_XoC5KGP2cJuPDNZyoG/view)
- [Download resume](https://drive.google.com/uc?export=download&id=1zRbi1kMt7dDfP_XoC5KGP2cJuPDNZyoG)

### Social and programming profiles

- [GitHub](https://github.com/EmonHira135923)
- [LinkedIn](https://www.linkedin.com/in/emonhossainhira/)
- [Twitter / X](https://x.com/hira_bd)
- [Facebook](https://www.facebook.com/Emon1359)
- [Instagram](https://www.instagram.com/hawladar76/)
- [WhatsApp](https://wa.me/8801817516654)
- [Facebook Messenger](https://www.facebook.com/messages/t/1504054170712783)
- [Codeforces](https://codeforces.com/profile/Emon_135923)
- [CodeChef](https://www.codechef.com/users/emonhira135923)
- [LeetCode](https://leetcode.com/u/EmonHira135923/)
- [HackerRank](https://www.hackerrank.com/profile/emonhossainhira1)

## Competitive programming stats

The Codeforces section reads the public API on the server and shows current and
maximum rating, uniquely solved problems, total submissions and up to five
recent submissions. API responses are revalidated hourly; an unavailable state
is shown if Codeforces cannot be reached.

CodeChef statistics are manually maintained in `src/data/codechef.ts` and show
rating, stars, contest count and solved problems, along with the last-updated
date and a link to the profile.

| CodeChef stat | Value |
| --- | --- |
| Rating | 1459 |
| Stars | 2★ |
| Contests | 15 |
| Problems solved | 312 |
| Last updated | 26 December 2026 |

## API routes

The Next.js Route Handlers expose the typed portfolio data:

| Endpoint | Data |
| --- | --- |
| `GET /api/projects` | Project list |
| `GET /api/projects/[id]` | A project by ID |
| `GET /api/skills` | Skills |
| `GET /api/experience` | Experience |
| `GET /api/education` | Education |

## Technology

- Next.js 16 App Router and Route Handlers
- React 19 and TypeScript
- Tailwind CSS 4
- React Icons
- EmailJS for contact-form delivery

Portfolio content is maintained in typed files under `src/data/`. The project
uses the same data for its pages and portfolio API routes; it has no separate
backend server or database.

## Project structure

```text
src/
├── app/          # Pages, layouts and API Route Handlers
├── Componets/    # Page and shared UI components
├── data/         # Typed portfolio content and video-resume configuration
└── types/        # Shared TypeScript types
```
