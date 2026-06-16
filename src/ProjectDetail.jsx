import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaCheckCircle, FaLaptopCode, FaGlobe, FaGithub, FaCube, FaTools } from 'react-icons/fa';

const projectDetails = {
  quickshop: {
    title: 'Smart & Simple E-commerce Solution',
    subtitle: 'A full-featured MERN stack shopping platform with real-time pricing and interactive admin panel.',
    image: '/images/quickshop2.png',
    tags: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    overview: 'QuickShop is a modern, lightweight e-commerce web application engineered to deliver a seamless online shopping experience. Designed with a robust MERN stack backend and a highly responsive Tailwind CSS frontend, it offers distinct dashboards and features tailored for both customers and store administrators.',
    features: {
      'Customer Experience': [
        'Dynamic Homepage displaying featured products and category slides.',
        'Advanced product listing with instant client-side search and filters.',
        'Detailed product views showing high-quality images, description, and pricing.',
        'Fully interactive Shopping Cart with live count and pricing updates.',
        'Secure client authentication using JSON Web Tokens (JWT).'
      ],
      'Admin Panel': [
        'Complete inventory control to add, edit, and delete catalog products.',
        'Real-time order tracking and order status management dashboard.',
        'Secure dashboard routes restricted via server-side authorization.'
      ]
    },
    role: 'Full-stack developer responsible for database schema modeling in MongoDB, developing REST API endpoints in Express.js, setting up security tokens via JWT, and coding the reactive customer interface using React.js and Tailwind CSS.',
    liveLink: 'https://github.com/Rutvikkkk/RutvikBhil-Portfolio',
    codeLink: 'https://github.com/Rutvikkkk/RutvikBhil-Portfolio'
  },
  'email-verification': {
    title: 'Real-Time Email Validator',
    subtitle: 'Accurate & fast email validator verifying MX records, syntax, and filtering disposable domains.',
    image: '/images/project22.png',
    tags: ['React.js', 'Tailwind CSS', 'Axios', 'REST API', 'Email Validator'],
    overview: 'The Email Verification Tool is a clean, web-based utility designed to validate email addresses in real-time before they are used in marketing campaigns or user registrations. It helps businesses reduce bounce rates and clean up database mailing lists.',
    features: {
      'Validation Core': [
        'Live Format Check checking syntax compliance.',
        'MX Records Verification verifying active mail server routing.',
        'Disposable Email Detection identifying temporary inbox providers (e.g., Mailinator).',
        'Clean results log featuring copyable status badges.'
      ]
    },
    role: 'Frontend Engineer responsible for designing the visual layout, writing form validation controllers, implementing Axios API handlers, and styling the status badges with custom colors.',
    liveLink: 'https://github.com/Rutvikkkk/RutvikBhil-Portfolio',
    codeLink: 'https://github.com/Rutvikkkk/RutvikBhil-Portfolio'
  },
  'shopify-scraper': {
    title: 'Shopify Store Product Scraper',
    subtitle: 'A developer utility to extract and parse complete product lists from any public Shopify website.',
    image: '/images/project33.png',
    tags: ['React.js', 'Tailwind CSS', 'JSON Parser', 'Node.js', 'Web Scraping'],
    overview: 'A developer utility tool designed to pull and parse product catalogs from public Shopify-powered websites. It simplifies competitive analysis, catalog research, and dropshipping product imports.',
    features: {
      'Scraper Capabilities': [
        'Domain checking and input validation for any public store URL.',
        'Automatic products.json parsing mapping to structured product object.',
        'Instant list view displaying images, pricing, variant count, and handles.',
        'Built-in product search and tag filtering of scraped results.'
      ]
    },
    role: 'Designed and built the user interface, handled cross-origin API requests, and built dynamic card list elements to render catalog details.',
    liveLink: 'https://github.com/Rutvikkkk/RutvikBhil-Portfolio',
    codeLink: 'https://github.com/Rutvikkkk/RutvikBhil-Portfolio'
  }
};

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = projectDetails[projectId];

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-zinc-950">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <button
          className="mt-4 px-6 py-2 bg-cyan-600 hover:bg-cyan-700 transition rounded text-white flex items-center gap-2"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft /> Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 md:px-12 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Navigation Bar */}
        <div className="flex justify-between items-center mb-8">
          <button
            className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-gray-300 rounded-xl transition flex items-center gap-2 text-sm cursor-pointer hover:text-white hover:border-cyan-500/30 shadow-md"
            onClick={() => navigate('/')}
          >
            <FaArrowLeft /> Back to Home
          </button>
          <div className="text-sm text-gray-500">Project Showcase</div>
        </div>

        {/* Header Block */}
        <div className="mb-10 text-left">
          <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-cyan-400 mb-3">
            {project.title}
          </h1>
          <p className="text-lg text-cyan-400/80 font-medium max-w-3xl leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Featured Image */}
        <div className="relative mb-12 rounded-3xl overflow-hidden border border-zinc-800/80 bg-zinc-950 shadow-2xl p-[1px] bg-gradient-to-b from-zinc-800 to-zinc-950">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-auto max-h-[60vh] object-cover rounded-3xl"
          />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Info */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Overview */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold mb-4 text-white flex items-center gap-2 border-b border-zinc-900 pb-3">
                <FaCube className="text-cyan-400 text-lg" /> Project Overview
              </h2>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light">
                {project.overview}
              </p>
            </div>

            {/* Features */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold mb-6 text-white flex items-center gap-2 border-b border-zinc-900 pb-3">
                <FaTools className="text-cyan-400 text-lg" /> Key Features & Architecture
              </h2>
              
              <div className="flex flex-col gap-8">
                {Object.entries(project.features).map(([sectionTitle, items]) => (
                  <div key={sectionTitle}>
                    <h3 className="text-lg font-semibold text-cyan-400/90 mb-3">{sectionTitle}</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 bg-zinc-900/40 p-4 rounded-xl border border-zinc-850 hover:border-zinc-800 transition">
                          <FaCheckCircle className="text-cyan-400 mt-1 flex-shrink-0 text-sm" />
                          <span className="text-gray-300 text-sm md:text-base leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {/* Project Links */}
            <div className="bg-gradient-to-br from-zinc-900/60 to-zinc-950 border border-zinc-900 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold mb-4 text-white">Project Access</h3>
              <div className="flex flex-col gap-3">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl transition flex justify-center items-center gap-2 text-sm shadow-lg shadow-cyan-600/20 cursor-pointer"
                >
                  <FaGlobe className="text-base" /> View Live Demo
                </a>
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-gray-300 hover:text-white font-bold rounded-xl transition flex justify-center items-center gap-2 text-sm cursor-pointer"
                >
                  <FaGithub className="text-lg" /> Browse Source Code
                </a>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4 text-white">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* My Role */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-3 text-white flex items-center gap-2">
                <FaLaptopCode className="text-cyan-400" /> Developer Role
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">
                {project.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
