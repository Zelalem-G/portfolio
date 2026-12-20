// ─────────────────────────────────────────────────────────────────────────────
// Projects shown on the home page and at /projects/<slug>.
//
// To add or swap a project:
//   1. Make its images:  npm run project-image -- "<screenshot path>" <name>
//   2. Add an entry below that uses those image names.
//   3. Delete the old entry (and its images in app/assets/projects/ if unused).
// Projects appear on the home page in the order they are listed here.
//
// Fields:
//   slug         URL: /projects/<slug>
//   title        Project name (card heading and page title)
//   summary      One or two sentences for the home page card
//   description  Intro paragraph at the top of the project page
//   stack        Tech list shown beside the intro
//   repoUrl      GitHub link
//   liveUrl      Optional live site; when set, it becomes the main button
//   cover        Image name for the 3D laptop and the page's top image
//   sections     Page body: heading, paragraphs, and optional images
// ─────────────────────────────────────────────────────────────────────────────

export const projects = [
  {
    slug: 'sportz',
    title: 'Sportz',
    summary:
      'A real-time sports commentary API that streams live scores and play-by-play to subscribed clients over WebSockets.',
    description:
      'A backend service for live sports coverage. REST endpoints manage matches and commentary, while WebSocket channels broadcast scores and play-by-play to every client subscribed to a match.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Drizzle ORM', 'WebSockets', 'Zod'],
    repoUrl: 'https://github.com/Zelalem-G/sportz-websockets-main',
    cover: 'sportz-1',
    sections: [
      {
        heading: 'REST and real-time, side by side',
        text: [
          'Matches and their commentary are created and read through a REST API backed by PostgreSQL, with Drizzle handling queries and migrations. A match’s status (scheduled, live or finished) is computed from its start and end times.',
          'Clients open a WebSocket connection and subscribe to the matches they care about. When commentary or a score update is posted, it is broadcast only to that match’s subscribers.',
        ],
      },
      {
        heading: 'Built to stay healthy under load',
        text: [
          'Heartbeat ping/pong checks drop dead connections. Message rate limiting and per-client subscription limits protect the server, and backpressure handling stops slow consumers from piling up unsent messages in memory.',
          'Every REST request and WebSocket message is validated with Zod schemas before it touches the database.',
        ],
      },
      {
        heading: 'Seeded and simulated',
        text: [
          'A seed script fills the database with sample matches, and a broadcast simulator replays match events at a configurable pace, so the whole real-time pipeline can be tested without a live game.',
        ],
      },
    ],
  },
  {
    slug: 'project-management',
    title: 'Project Management SaaS',
    summary:
      'A multi-tenant workspace where teams manage projects and tasks, with Kanban and calendar views, analytics, and automated reminders.',
    description:
      'A full-stack, multi-tenant project management app. Each organization gets its own workspace with team memberships, projects, tasks and analytics, and background jobs keep everyone on schedule.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Clerk', 'Inngest', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Zelalem-G/project-management',
    cover: 'project-management-1',
    sections: [
      {
        heading: 'A workspace for every team',
        text: [
          'Users sign in with Clerk and switch between organization workspaces. Each workspace has its own members, projects and tasks, stored in PostgreSQL through Prisma, and the dashboard shows what needs attention at a glance.',
        ],
      },
      {
        heading: 'Seeing the work',
        text: [
          'Every project has Kanban, calendar and analytics views. Charts break tasks down by status, type and priority, and the calendar shows what is due and when.',
        ],
        images: ['project-management-2', 'project-management-3'],
      },
      {
        heading: 'Automation in the background',
        text: [
          'Inngest jobs run outside the request cycle to send task assignment emails and due-date alerts, so the API stays fast while notifications go out reliably.',
        ],
      },
    ],
  },
  {
    slug: 'work-connect',
    title: 'WorkConnect',
    summary:
      'A local service marketplace connecting customers with skilled workers, built by a five-person team I led during my internship.',
    description:
      'A full-stack marketplace for local services. Customers find and hire workers, workers manage their jobs and earnings, and admins oversee every request on the platform. Built at EagleLion System Technology, where I led a team of five.',
    stack: ['Next.js', 'React', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Zelalem-G/work-connect',
    cover: 'work-connect-1',
    sections: [
      {
        heading: 'Three sides of one marketplace',
        text: [
          'Customers browse professionals by category, rating, price and location. Workers get a dashboard for incoming job requests, active jobs and earnings. Admins see every service request across the platform and can step in on disputes.',
        ],
        images: ['work-connect-2', 'work-connect-3'],
      },
      {
        heading: 'Leading the build',
        text: [
          'I led the five-person team, architected the database schemas and UI prototypes, and built responsive Next.js and Tailwind CSS components, improving load speed by about 30% with mentorship from a senior developer.',
        ],
      },
    ],
  },
  {
    slug: 'wild-oasis',
    title: 'The Wild Oasis',
    summary:
      'An internal cabin booking dashboard for hotel staff, with bookings, check-ins, and occupancy and sales analytics.',
    description:
      'A cabin rental management system for hotel staff. Employees manage cabins, bookings and guests, check guests in and out, and track sales and occupancy, with role-based access for admins and staff.',
    stack: ['React', 'React Query', 'Supabase', 'Tailwind CSS', 'Recharts'],
    repoUrl: 'https://github.com/Zelalem-G/the-wild-oasis',
    cover: 'wild-oasis-1',
    sections: [
      {
        heading: 'A dashboard for the front desk',
        text: [
          'The dashboard shows today’s check-ins and check-outs, plus bookings, sales, occupancy and stay-length charts for the last 7, 30 or 90 days.',
        ],
      },
      {
        heading: 'Bookings that scale',
        text: [
          'Staff filter bookings by status and sort them by date or amount. Data is fetched and cached with React Query and paginated on the server, keeping the UI responsive as bookings grow. Supabase provides the database, authentication and photo storage.',
        ],
        images: ['wild-oasis-2'],
      },
    ],
  },
];

export function getProject(slug) {
  return projects.find(project => project.slug === slug);
}
