import { useParams, useNavigate } from 'react-router-dom';

const projectDetails = {
  'simplifyte-app': {
    title: 'Simplifyte — Workflow Management SaaS',
    tagline: 'The core product I work on full-time as a frontend developer.',
    liveUrl: 'https://simplifyte.com',
    liveLabel: 'Visit simplifyte.com',
    badges: ['Production Product', 'Frontend Lead'],
    description: `
Simplifyte is a workflow management SaaS product built for professional service teams —
CA firms, consultants, advocates, IT companies, and other service-based businesses.

It brings projects, tasks, clients, reminders, documents, events, communication, and
deadlines into one centralized workspace, replacing scattered tools, spreadsheets,
chats, and manual follow-ups with a single system that gives teams clear visibility
into their work.

🎯 What it solves
- Reduces confusion across teams juggling multiple clients and deadlines
- Improves accountability by tracking who owns what and when it's due
- Helps teams complete client work faster with clarity instead of chaos

🔧 Core Modules
- Project & task management with status tracking
- Client workspace with history and related documents
- Reminders, events, and deadline tracking
- Team communication tied directly to work items
- Document storage and organization per client/project

👨‍💻 My Role
- Own the frontend architecture and lead frontend development
- Build and maintain core product features end-to-end
- Work closely with design and backend to ship a fast, reliable UI
- Focus on usability for non-technical, deadline-driven service teams

🖥️ Tech Stack
React.js, Tailwind CSS, REST APIs, modern component-driven frontend architecture
    `
  },
  'valleyview-homestay': {
    title: 'Valleyview Homestay',
    tagline: 'A booking-focused website built for a homestay client.',
    liveUrl: 'https://valleyviewhomestay.com',
    liveLabel: 'Visit valleyviewhomestay.com',
    badges: ['Client Project'],
    description: `
Valleyview Homestay is a marketing and booking website I built for a homestay client to
help them showcase their property and convert visitors into direct bookings, reducing
reliance on third-party listing platforms.

🔧 Key Features
- Clean, image-led homepage showcasing rooms and amenities
- Room/property detail sections with photo galleries
- Booking/enquiry flow to capture direct reservations
- Fully responsive design for mobile-first browsing
- Fast load times and SEO-friendly structure for local search

👨‍💻 My Role
- Designed and built the full website from scratch for the client
- Handled end-to-end frontend development and deployment
- Worked directly with the client on content, structure, and revisions

🖥️ Tech Stack
React.js, Tailwind CSS, responsive design
    `
  },
  'simplifyte-website': {
    title: 'Simplifyte.com — Marketing Website',
    tagline: 'The public-facing marketing site for the Simplifyte product.',
    liveUrl: 'https://simplifyte.com',
    liveLabel: 'Visit simplifyte.com',
    badges: ['Company Website'],
    description: `
The marketing website for Simplifyte — built to explain the product to professional
service teams (CA firms, consultants, advocates, IT companies) and convert visitors
into signups/demos.

🔧 Key Features
- Clear product messaging and feature breakdown for a non-technical audience
- Responsive landing page optimized for conversions
- Sections covering use cases across different service industries
- Fast, lightweight build for good performance and SEO

👨‍💻 My Role
- Built the frontend of the marketing site
- Translated product positioning into a clean, conversion-focused layout
- Ensured consistency with the in-app product design language

🖥️ Tech Stack
React.js, Tailwind CSS
    `
  }
};

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = projectDetails[projectId];

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-black">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <button
          className="mt-4 px-6 py-2 bg-white text-black hover:bg-white-50 transition rounded-lg font-semibold"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-black text-white px-6 py-16">
      <div className="w-full max-w-4xl">
        <button
          className="mb-8 px-4 py-2 bg-black-200 hover:bg-black-50 transition rounded-lg text-white-50 hover:text-white text-sm font-medium"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.badges.map((b) => (
            <span key={b} className="badge">{b}</span>
          ))}
        </div>

        <h1 className="text-3xl md:text-5xl font-bold mb-3">{project.title}</h1>
        <p className="text-white-50 text-lg mb-8">{project.tagline}</p>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mb-10 px-5 py-3 bg-white text-black font-semibold rounded-lg hover:bg-white-50 transition-colors"
          >
            {project.liveLabel}
            <span aria-hidden="true">↗</span>
          </a>
        )}

        <pre className="whitespace-pre-wrap text-base md:text-lg leading-relaxed bg-black-100 border border-black-50 rounded-xl p-6 md:p-8">
          {project.description.trim()}
        </pre>
      </div>
    </div>
  );
};

export default ProjectDetail;
