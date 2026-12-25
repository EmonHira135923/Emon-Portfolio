import type { ProjectCategory } from "./types";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  // Full stack project done
  {
    id: "fullstack",
    label: "Full Stack",
    accentColor: "cyan",
    projects: [
      {
        id: "fs-01",
        title: "The Daily Jhalokathi – Modern Bengali News Portal",
        shortDescription:
          "A full-stack modern Bengali news portal built with Next.js 16, React 19, and MongoDB featuring real-time breaking news, secure authentication, and a complete admin dashboard.",
        fullDescription:
          "A Bengali news portal with breaking news, category filtering, comments and replies, and an admin dashboard.",
        image: "https://i.ibb.co.com/F4zGvdPM/The-Daily-Jhalokathi.webp",
        featured: true,
        techStack: [
          "Next.js",
          "React",
          "MongoDB",
          "JWT",
          "bcrypt",
          "Cloudinary",
          "Tailwind CSS",
          "DaisyUI",
          "Weather API",
        ],
        challenges: [
          "Building secure login with access and refresh tokens.",
          "Separating public data from admin-only data.",
          "Managing comments and replies.",
        ],
        futureImprovements: [
          "News search.",
          "Saved articles.",
          "Better SEO.",
          "Automated tests.",
        ],
        detailNotesSource: "owner",
        features: [
          "Modern Bengali news publishing platform",
          "Public homepage with latest news and category filtering",
          "Real-time breaking news ticker",
          "News details page with related news",
          "Social sharing functionality",
          "Comment and reply system",
          "JWT authentication with access and refresh tokens",
          "HTTP-only cookie based secure authentication",
          "Role-based admin access control",
          "Complete admin dashboard",
          "News CRUD management system",
          "User management system",
          "Comment and reply moderation",
          "Contact message management",
          "Cloudinary image upload integration",
          "Live weather widget integration",
        ],
        roles: [
          "Admin: Manage news articles, breaking news, users, comments, replies, and contact messages",
          "User: Read news, create comments, reply to discussions, and submit contact messages",
        ],
        architecture:
          "Built with Next.js App Router architecture where frontend pages and backend API routes are handled in a single full-stack application. Public APIs provide optimized DTO responses while protected admin APIs handle complete data operations.",
        authentication:
          "Implemented secure JWT authentication using accessToken and refreshToken stored in HTTP-only cookies. Middleware validates protected routes and automatically refreshes expired access tokens.",
        security:
          "Public users only access filtered DTO-based APIs while sensitive operations are protected through JWT verification and admin authorization checks.",
        database: [
          "Users collection - User accounts, roles, authentication information",
          "News collection - Articles, categories, images, timestamps, and content",
          "Comments collection - User comments and discussion data",
          "Replies collection - Nested comment reply system",
          "Contacts collection - User contact messages",
          "Breaking News collection - Homepage breaking news ticker content",
        ],
        apiFeatures: [
          "Public news API with optimized response data",
          "Admin-only news CRUD APIs",
          "Breaking news management APIs",
          "Protected comment and reply APIs",
          "Secure contact management APIs",
        ],
        additionalServices: [
          "Cloudinary for image hosting",
          "OpenWeatherMap API for weather widget",
          "bcrypt for password hashing",
        ],
        githubLink: "https://github.com/EmonHira135923/The-Daily-Jhalokathi",
        liveLink: "https://the-daily-jhalokathi.vercel.app/",
      },
      {
        id: "fs-02",
        title: "Contest Hub Platform – Full-Stack Contest Management System",
        shortDescription:
          "A full-stack contest management platform where creators publish contests, users participate and submit entries, and admins manage the entire platform through role-based dashboards.",
        fullDescription:
          "A contest management system where creators publish contests, users join and submit work, and admins manage the platform through role-based dashboards.",
        image: "https://i.ibb.co.com/JRyzWs6b/Contest-Hub-Platform.webp",
        featured: true,
        techStack: [
          "Next.js",
          "React",
          "Tailwind CSS",
          "Node.js",
          "MongoDB",
          "NextAuth",
          "JWT",
          "Stripe",
          "Cloudinary",
        ],
        challenges: [
          "Giving users, creators and admins the correct access.",
          "Making social login and custom JWT login work together.",
          "Tracking payments, submissions and winners.",
        ],
        futureImprovements: [
          "Schema validation.",
          "Better error handling and logging.",
          "Unit and integration tests.",
          "Server-side role guards.",
          "Better admin analytics.",
        ],
        detailNotesSource: "owner",
        features: [
          "Role-based authentication system",
          "Admin, Creator, and User dashboards",
          "Contest creation and approval workflow",
          "Public contest browsing, search, and filtering",
          "Stripe-powered paid contest participation",
          "Assignment submission system",
          "Winner declaration workflow",
          "Contest analytics dashboard",
          "User participation statistics",
          "Creator performance tracking",
          "Admin user and contest management",
          "Google and GitHub social login",
          "JWT access and refresh token authentication",
          "Cloudinary image upload integration",
          "Nodemailer invitation email system",
          "Responsive modern UI",
        ],
        roles: [
          "User: Browse contests, join competitions, make payments, submit assignments, and view participation history",
          "Creator: Create contests, manage own contests, review submissions, and declare winners",
          "Admin: Manage users, approve/reject creator contests, manage creators, invitations, and platform activities",
        ],
        architecture:
          "Built using Next.js App Router with frontend pages, backend API routes, authentication logic, and database utilities inside a single full-stack application. Shared components, hooks, and providers handle reusable UI and application state management.",
        authentication:
          "Implemented hybrid authentication using NextAuth for Google/GitHub OAuth and custom JWT authentication with access and refresh tokens stored in HTTP-only cookies. Middleware validates protected routes and applies role-based authorization.",
        contestWorkflow:
          "Creator creates a contest → Admin reviews and approves → Contest becomes publicly available → Users participate through Stripe payment → Users submit assignments → Creator reviews submissions → Winner is declared and contest status is updated.",
        database: [
          "Users collection - User accounts, roles, profile information, OAuth provider data",
          "Contests collection - Contest details, creator information, prizes, deadlines, and status",
          "Payments collection - Payment records, submission status, and winner information",
        ],
        security: [
          "JWT authentication with HTTP-only cookies",
          "Role-based access control using middleware",
          "Protected admin and creator routes",
          "NextAuth secure session management",
          "Password hashing using bcrypt",
          "Invitation tokens with expiration handling",
          "Server-side session validation",
        ],
        payment:
          "Integrated Stripe checkout system for secure contest participation payments with payment tracking and winner status management.",
        analytics:
          "Implemented role-specific analytics dashboards with Recharts-powered charts for admin platform statistics and creator performance insights.",
        githubLink: "https://github.com/EmonHira135923/Contest-Hub-Platform",
        liveLink: "https://contest-hub-platform.vercel.app/",
      },
      {
        id: "fs-03",
        title: "ZapShift – Parcel Delivery & Courier Management Platform",
        shortDescription:
          "A full-stack parcel delivery management platform for booking, tracking, and managing courier operations with dedicated workflows for users, riders, and admins.",
        fullDescription:
          "A parcel delivery platform for booking, payment and tracking, with separate workflows for customers, riders and admins.",
        image: "https://i.ibb.co.com/cc02yt4M/Zap-Shift-Project.webp",
        featured: true,
        techStack: [
          "Next.js",
          "React",
          "Tailwind CSS",
          "Node.js",
          "MongoDB Atlas",
          "NextAuth",
          "JWT",
          "Stripe",
          "Cloudinary",
          "Nodemailer",
        ],
        challenges: [
          "Managing multiple roles securely.",
          "Keeping parcels, payments and tracking in sync.",
          "Updating parcel status after Stripe payment.",
        ],
        futureImprovements: [
          "Real-time notifications.",
          "Admin reports.",
          "Advanced search.",
          "Better tracking map.",
          "SMS notifications.",
        ],
        detailNotesSource: "owner",
        features: [
          "Role-based authentication system (Admin, Rider, User)",
          "Email/password and Google/GitHub social authentication",
          "JWT-based secure authorization",
          "Parcel booking with automatic cost calculation",
          "Parcel search, filtering, update, and deletion",
          "Rider application and admin approval system",
          "Rider assignment and delivery management workflow",
          "Stripe payment integration",
          "Automatic tracking log generation",
          "Cloudinary profile image upload",
          "Dedicated dashboards for Admin, Rider, and User",
        ],
        roles: [
          "Admin: Manage users, parcels, riders, assignments, and access admin dashboard",
          "Rider: Accept/reject deliveries, update pickup and delivery status",
          "User: Book parcels, make payments, and track delivery progress",
        ],
        architecture:
          "Built with Next.js App Router architecture where frontend pages and backend API route handlers are maintained inside a single application. MongoDB handles data storage while middleware manages authentication and role authorization.",
        database: [
          "Users collection - Account information, roles, authentication data",
          "Parcels collection - Sender, receiver, delivery status, cost, assignment data",
          "Payments collection - Transaction and payment records",
          "Riders collection - Rider applications and operational status",
          "Trackings collection - Delivery tracking history logs",
        ],
        authentication:
          "Hybrid authentication system combining custom JWT authentication with NextAuth social login. Protected routes are secured using middleware-based role validation.",
        payment:
          "Integrated Stripe checkout system for secure parcel payments with automated payment confirmation and parcel status updates.",
        githubLink: "https://github.com/EmonHira135923/Zap-Shift-Project",
        liveLink: "https://zap-shift-project-sooty.vercel.app/",
      },
      {
        id: "fs-04",
        title: "TravelEase – Vehicle Booking & Trip Management Platform",
        shortDescription:
          "A full-stack vehicle rental platform with booking system, dashboard management, and Firebase authentication.",
        fullDescription:
          "TravelEase is a modern full-stack MERN application that connects vehicle owners with travelers. Users can browse vehicles, view details, and book rides, while owners can manage listings via a dashboard. It includes Firebase authentication, protected routes, real-time availability, and a responsive UI with smooth animations.",
        image: "https://i.ibb.co.com/Q3Jj9F43/Final-Easy-Ride-portfolio.png",
        featured: true,
        techStack: [
          "React",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Firebase",
          "Tailwind CSS",
          "Framer Motion",
        ],
        challenges: [
          "Keeping vehicle availability and booking records consistent between traveler and owner workflows.",
          "Protecting dashboard and booking routes while coordinating Firebase authentication with backend data.",
        ],
        futureImprovements: [
          "Add server-side booking-date validation and conflict prevention.",
          "Cover booking, availability, and owner-management flows with automated tests.",
          "Add payment and booking notifications if the product scope requires them.",
        ],
        detailNotesSource: "suggested",
        githubLink:
          "https://github.com/EmonHira135923/Easy-Ride-Client-Management",
        liveLink: "https://travel-easy-with-ride-sharing.netlify.app/",
      },
      {
        id: "fs-05",
        title: "Kaptain Planet",
        shortDescription:
          "A full-stack platform with role-based dashboards, authentication, and project/blog management.",
        fullDescription:
          "Kaptain Planet is a full-stack web application with role-based access control. Admins can manage users, assign roles, and perform CRUD operations on projects and blogs. Users can explore content and manage profiles. Built with JWT authentication and Cloudinary image handling.",
        image: "https://i.ibb.co.com/TB2Hgbpy/Final-Kaptain-Portfolio.png",
        featured: true,
        techStack: [
          "React",
          "Node.js",
          "MongoDB",
          "Tailwind CSS",
          "JWT",
          "Cloudinary",
        ],
        challenges: [
          "Separating admin-only account and role controls from user-facing project and blog operations.",
          "Managing JWT-protected actions alongside Cloudinary image uploads.",
        ],
        futureImprovements: [
          "Add centralized input validation, error responses, and audit logs for role and content changes.",
          "Test authentication, authorization, content management, and image uploads.",
          "Add search and pagination to user and content management views.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Kaptain-Planet-Client",
        liveLink: "https://kaptain-planet-client.vercel.app",
      },
      {
        id: "fs-06",
        title: "Hero Kidzz",
        shortDescription:
          "A full-stack single-vendor e-commerce app with authentication, cart, and checkout flow.",
        fullDescription:
          "Hero Kidzz is a full-stack e-commerce application for children's products. Users can browse products, view details, and add items to their cart after authentication. It includes a complete shopping flow with cart and checkout (without payment integration) and uses NextAuth with Google login.",
        image: "https://i.ibb.co.com/rRP27YT8/Final-Hero-Kids-Portfolio.png",
        featured: true,
        techStack: ["Next.js", "MongoDB", "NextAuth", "Google OAuth", "imgbb"],
        challenges: [
          "Keeping authenticated users' cart contents and checkout state consistent.",
          "Handling product and order records while the checkout flow has no payment integration.",
        ],
        futureImprovements: [
          "Add payment processing if required and clearly show order status to customers.",
          "Validate stock and checkout data on the server.",
          "Add automated tests for login, cart, and checkout flows.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Hero-Kids-Project",
        liveLink: "https://hero-kids-project.vercel.app",
      },
      {
        id: "fs-07",
        title: "Smart Deals",
        shortDescription:
          "A full-stack marketplace with Firebase authentication, product management, and bidding system.",
        fullDescription:
          "Smart Deals is a marketplace-style full-stack application where users can browse products, manage listings, and interact through a bidding system. It features Firebase authentication, protected routes, and user-specific dashboards like 'My Items'.",
        image: "https://i.ibb.co.com/YBsHPTMh/Final-Smart-Portfolio.png",
        featured: true,
        techStack: ["React", "Node.js", "MongoDB", "Firebase", "Google OAuth"],
        challenges: [
          "Keeping bid and listing states consistent as users interact with the same marketplace items.",
          "Restricting each user's dashboard and listing actions to their authenticated account.",
        ],
        futureImprovements: [
          "Validate bids and listing updates on the server and add a clear bid history.",
          "Add notifications for bid and listing changes.",
          "Test authentication, listing ownership, and bidding flows.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Smart-Deals-Client",
        liveLink: "https://smart-deal-000.netlify.app/",
      },
    ],
  },
  // Template website
  {
    id: "frontend",
    label: "Frontend",
    accentColor: "purple",
    projects: [
      {
        id: "fe-01",
        title: "TechWave",
        shortDescription:
          "A premium dark-themed podcast landing page with glassmorphism UI, animations, and interactive audio player.",
        fullDescription:
          "TechWave is a high-end static podcast landing page built with HTML, Tailwind CSS, and vanilla JavaScript. It features glassmorphism design, animated audio visualizers, custom cursor, scroll animations, and a full podcast UI including player, episodes, pricing, and testimonials. Designed to deliver a premium modern UI/UX experience.",
        image: "https://i.ibb.co.com/cKXtx4DV/Final-Techwave-Portfolio.png",
        featured: true,
        techStack: ["HTML", "Tailwind CSS", "JavaScript"],
        challenges: [
          "Keeping player controls, playback state, and audio-visualizer feedback in sync.",
          "Maintaining animation performance and readable layouts across screen sizes.",
        ],
        futureImprovements: [
          "Connect episode controls to real audio sources and provide playback feedback.",
          "Add keyboard-accessible controls and a reduced-motion option.",
          "Test playback behavior and layouts across browsers and devices.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/TechWave",
        liveLink: "https://emonhira135923.github.io/TechWave/",
      },
      {
        id: "fe-02",
        title: "C Programming Guide",
        shortDescription:
          "A structured documentation-style website covering complete C programming fundamentals.",
        fullDescription:
          "A complete theory-first C programming guide covering topics like variables, data types, operators, conditions, and loops. Includes explanations, tables, and real code examples. Designed as a learning platform for beginners with structured content and clean UI.",
        image: "https://i.ibb.co.com/SXRYWhjQ/Final-C-portfolio.png",
        featured: true,
        techStack: ["HTML", "Tailwind CSS", "JavaScript"],
        challenges: [
          "Organizing programming topics so learners can move through the guide clearly.",
          "Keeping explanations, tables, and code examples consistent and readable.",
        ],
        futureImprovements: [
          "Add topic search and a navigable contents index.",
          "Add interactive or runnable examples and learner progress tracking.",
          "Check code examples and page structure with automated tests.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/C-Programming",
        liveLink: "https://c-proggraming-week-01-full-review.netlify.app/",
      },
      {
        id: "fe-03",
        title: "Knowledge Vault",
        shortDescription:
          "A SaaS-style landing page for a personal knowledge management (second brain) system.",
        fullDescription:
          "Knowledge Vault is a modern SaaS landing page focused on structured thinking and knowledge management. It presents a 'second brain' concept with sections for problem-solving, features, and product value, demonstrating strong UI/UX and product thinking.",
        image: "https://i.ibb.co.com/XZgqBGrr/Final-Knowledge-Portfolio.png",
        featured: true,
        techStack: ["HTML", "Tailwind CSS", "React Icons", "JavaScript"],
        challenges: [
          "Explaining the second-brain product concept clearly through a static landing page.",
          "Presenting product benefits and calls to action in a coherent visual hierarchy.",
        ],
        futureImprovements: [
          "Add a small functional demo to show how notes or knowledge are organized.",
          "Support searchable examples or an interactive feature walkthrough.",
          "Review keyboard access, responsive behavior, and page performance.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Knowledge-Vault",
        liveLink: "https://emonhira135923.github.io/Knowledge-Vault/",
      },
      {
        id: "fe-05",
        title: "Personal Portfolio v2",
        shortDescription:
          "A personal portfolio showcasing programming skills, projects, and learning journey.",
        fullDescription:
          "An improved portfolio website highlighting programming knowledge, DSA background, and web development skills. Includes sections for projects, skills, and personal information.",
        image: "https://i.ibb.co.com/93hx2zg4/Final-Demo-portfolio-2.png",
        featured: false,
        techStack: ["HTML", "Tailwind CSS", "React Icons", "JavaScript"],
        challenges: [
          "Keeping portfolio sections and project information easy to scan as content grows.",
          "Maintaining consistent navigation and layout across screen sizes.",
        ],
        futureImprovements: [
          "Keep project descriptions and links current as the portfolio changes.",
          "Review image loading, keyboard access, and responsive layouts.",
          "Add automated checks for the main navigation and project links.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/My-Portfolio",
        liveLink: "https://emonhira135923.github.io/My-Portfolio/",
      },
      {
        id: "fe-06",
        title: "Demo Portfolio",
        shortDescription:
          "A basic personal portfolio website with structured sections and clean layout.",
        fullDescription:
          "A beginner-friendly portfolio project featuring about, skills, resume, and contact sections. Focused on layout structuring and UI basics.",
        image: "https://i.ibb.co.com/67qgYZrj/Final-Demo-portfolio.png",
        featured: false,
        techStack: ["HTML", "Tailwind CSS", "React Icons"],
        challenges: [
          "Structuring the about, skills, resume, and contact sections into a clear portfolio layout.",
          "Keeping the page usable on smaller screens as well as desktop.",
        ],
        futureImprovements: [
          "Replace any remaining demonstration copy or placeholder links with approved content.",
          "Add keyboard and screen-reader checks for navigation and calls to action.",
          "Test the layout at common mobile, tablet, and desktop widths.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Demo-Portfolio",
        liveLink: "https://emonhira135923.github.io/Demo-Portfolio/",
      },
      {
        id: "fe-07",
        title: "Flower Shop",
        shortDescription:
          "A responsive flower shop landing page with product showcase and cart UI.",
        fullDescription:
          "A frontend e-commerce style project displaying flower products, pricing, and promotional sections. Designed to practice layout, UI design, and responsiveness.",
        image:
          "https://i.ibb.co.com/84RqhG1Q/Final-flower-planet-portfolio.png",
        featured: false,
        techStack: ["HTML", "CSS"],
        challenges: [
          "Presenting product images, prices, and promotions in a responsive storefront layout.",
          "Keeping the current cart interface understandable without implying a complete purchase flow.",
        ],
        futureImprovements: [
          "Implement functional cart, product filtering, and checkout behavior if expanding the project.",
          "Add accessible product controls and clear empty-cart feedback.",
          "Test the storefront layout across screen sizes.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/PH---Assignment---02",
        liveLink: "https://emonhira135923.github.io/PH---Assignment---02/",
      },
      {
        id: "fe-08",
        title: "New Year Landing Page",
        shortDescription:
          "A simple landing page built to practice HTML and CSS layout concepts.",
        fullDescription:
          "A basic practice project focused on understanding layout, spacing, and structure using pure HTML and CSS.",
        image: "https://i.ibb.co.com/9mWv3KnF/Final-New-Year-Portfolio.png",
        featured: false,
        techStack: ["HTML", "CSS"],
        challenges: [
          "Creating a clear visual hierarchy with a simple HTML and CSS layout.",
          "Keeping spacing and content readable on narrow screens.",
        ],
        futureImprovements: [
          "Add meaningful content or a small interaction while keeping the page lightweight.",
          "Check color contrast, semantic structure, and responsive spacing.",
          "Add a basic cross-device visual check.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/New-Year-Project",
        liveLink: "https://emonhira135923.github.io/New-Year-Project/",
      },
      {
        id: "fe-09",
        title: "Logo UI Template",
        shortDescription:
          "A dark-themed UI template landing page for agency-style websites.",
        fullDescription:
          "A simple UI template project featuring a dark theme layout, CTA sections, and basic form UI. Built for practice and design experimentation.",
        image: "https://i.ibb.co.com/svT4YwYb/Final-LOGO-Portfolio.png",
        featured: false,
        techStack: ["HTML", "CSS"],
        challenges: [
          "Making the dark agency-style layout and calls to action clear and consistent.",
          "Providing a usable form interface across desktop and mobile layouts.",
        ],
        futureImprovements: [
          "Connect the form to a real submission endpoint and add validation feedback.",
          "Replace any demo copy with project-specific content.",
          "Check keyboard access, contrast, and responsive behavior.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/PH---Assignment---01",
        liveLink: "https://emonhira135923.github.io/PH---Assignment---01/",
      },
      {
        id: "fe-10",
        title: "JobBox",
        shortDescription:
          "A basic job search landing page with listing and application sections.",
        fullDescription:
          "A beginner-level project that simulates a job listing platform with company cards and application flow UI. Focused on basic layout and structure.",
        image: "https://i.ibb.co.com/60s6GZjc/Final-Job-Search.png",
        featured: false,
        techStack: ["HTML", "CSS"],
        challenges: [
          "Presenting job listings and an application interface clearly in a lightweight static page.",
          "Making the listing cards and application actions understandable on small screens.",
        ],
        futureImprovements: [
          "Add job search and filtering if the project grows beyond a static showcase.",
          "Connect listings and applications to a data source with server-side validation.",
          "Test the application flow and responsive layout.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Job-Search-Project",
        liveLink: "https://emonhira135923.github.io/Job-Search-Project/",
      },
    ],
  },
  // Advanced frontend projects with vanilla JS and React
  {
    id: "advanced-frontend",
    label: "React & Vanilla JS",
    accentColor: "pink",
    projects: [
      {
        id: "af-01",
        title: "Emergency Service Directory",
        shortDescription:
          "A web app that provides quick access to Bangladesh emergency services with call, copy, and history tracking features.",
        fullDescription:
          "Emergency Service Directory is a web application designed to provide users with quick and easy access to important emergency service contacts in Bangladesh. It includes interactive emergency cards for services like police, ambulance, and fire service. Users can copy hotline numbers, simulate calls with a coin-based system, and track their call history. The project features a responsive UI built with Tailwind CSS and DaisyUI, along with dynamic DOM manipulation using vanilla JavaScript.",
        image: "https://i.ibb.co.com/4g0X5N3b/Final-emergency-portfolio.png",
        featured: true,
        techStack: [
          "HTML",
          "Tailwind CSS",
          "DaisyUI",
          "JavaScript",
          "Font Awesome",
        ],
        challenges: [
          "Keeping emergency contact information accurate, easy to find, and easy to copy.",
          "Making call actions and simulated call-history behavior clear to users.",
        ],
        futureImprovements: [
          "Document and periodically verify the source of the displayed emergency contacts.",
          "Add regional filtering and accessible feedback for copy and call actions.",
          "Test the contact data and interaction flows across devices.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Emergency-Service-Directory",
        liveLink:
          "https://emonhira135923.github.io/Emergency-Service-Directory/",
      },
      {
        id: "af-02",
        title: "Green Earth",
        shortDescription:
          "A tree plantation web app where users can explore plants, add to cart, and donate to support environmental initiatives.",
        fullDescription:
          "Green Earth is a tree plantation web application designed to promote environmental awareness and encourage users to contribute to a greener planet. Users can browse plants, filter by categories, view detailed information in modal popups, and add items to a cart with real-time price calculation. The platform also includes a donation system where users can input their details and contribute to planting trees. Built using vanilla JavaScript with API integration, it demonstrates dynamic DOM manipulation, responsive UI design, and real-world interaction features.",
        image: "https://i.ibb.co.com/Jwh28cC4/Final-Green-Tree-portfolio.png",
        featured: true,
        techStack: [
          "HTML",
          "CSS",
          "Tailwind CSS",
          "DaisyUI",
          "JavaScript",
          "Font Awesome",
          "API Integration",
        ],
        challenges: [
          "Keeping category filters, product details, cart contents, and displayed totals consistent.",
          "Handling API-backed content and form input without leaving users unsure about the result.",
        ],
        futureImprovements: [
          "Add persistent cart storage and payment processing if the donation flow is intended to collect real payments.",
          "Connect donation claims to a clearly identified, verifiable service.",
          "Add loading, error, and retry states with tests for cart calculations.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Green-Earth-Website",
        liveLink: "https://green-earth-website-project.netlify.app/",
      },
      {
        id: "af-03",
        title: "Customer Support Zone",
        shortDescription:
          "A React-based ticket management system for tracking, updating, and resolving customer support requests.",
        fullDescription:
          "Customer Support Zone is a React-based web application designed to manage customer support tickets efficiently. It allows users to view tickets, track their status, and mark them as resolved. The application features dynamic state management where tickets move between 'In Progress' and 'Resolved' sections based on user interaction. Built following a Figma design, it includes responsive layouts, interactive UI components, and toast notifications using React-Toastify for a better user experience.",
        image:
          "https://i.ibb.co.com/8Ls7f1SM/Final-customer-support-zone-portfolio.png",
        featured: true,
        techStack: [
          "React.js",
          "Tailwind CSS",
          "DaisyUI",
          "JavaScript",
          "React-Toastify",
        ],
        challenges: [
          "Keeping ticket status and the in-progress and resolved views synchronized after actions.",
          "Making status changes and toast feedback clear on both desktop and mobile.",
        ],
        futureImprovements: [
          "Persist tickets through a backend and add assignment and priority fields.",
          "Add search and filtering for larger ticket lists.",
          "Test status transitions, notifications, and keyboard accessibility.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Customer-Support-Zone",
        liveLink: "https://customer-supports-zone-project.netlify.app/",
      },
      {
        id: "af-04",
        title: "HERO.IO - Mobile & Web Applications",
        shortDescription:
          "A React-based app platform where users can explore, search, and install trending mobile applications with detailed insights.",
        fullDescription:
          "HERO.IO is a modern React-based web application that allows users to discover trending mobile apps, search through a full app catalog, and view detailed information about each app. It features dynamic routing, search and filter functionality, and interactive UI elements. Users can view app details including downloads, ratings, and descriptions, and simulate app installation using LocalStorage. The platform also includes data visualization with Recharts and responsive design for all devices.",
        image: "https://i.ibb.co.com/hFNLkvYW/Final-Hero-app-Portfolio.png",
        featured: true,
        techStack: [
          "React.js",
          "React Router",
          "Tailwind CSS",
          "Recharts",
          "JavaScript",
          "LocalStorage",
          "React Toastify",
        ],
        challenges: [
          "Keeping catalog search, filters, app details, and chart data consistent across routes.",
          "Persisting simulated installs in LocalStorage without confusing that state with a real installation.",
        ],
        futureImprovements: [
          "Load catalog and installation data from a backend if accounts or multiple devices are supported.",
          "Add accessible chart summaries and clearer empty-search feedback.",
          "Test routing, filters, and persisted install state.",
        ],
        detailNotesSource: "suggested",
        githubLink: "https://github.com/EmonHira135923/Hero-App",
        liveLink: "https://hero-app-website.netlify.app/",
      },
    ],
  },
];
