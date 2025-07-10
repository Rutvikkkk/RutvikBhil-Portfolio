import { useParams, useNavigate } from 'react-router-dom';

const projectDetails = {
  quickshop: {
    title: '🛍️ QuickShop – Smart & Simple E-commerce Solution',
    image: '/images/quickshop2.png',
    description: `
QuickShop is a modern and lightweight e-commerce web application built to deliver a seamless online shopping experience for both buyers and administrators. Ideal for small businesses or as a portfolio showcase.

🔧 Key Features

🛒 Customer Side:
- Homepage with featured products and categories
- Product listings with search and filter
- Detailed product pages with images and pricing
- Cart system with live pricing updates
- Smooth checkout process
- User order history
- Auth system (JWT)

🛠️ Admin Side:
- Add/edit/delete products
- Update order statuses
- Admin dashboard 

🖥️ Tech Stack:
React.js, Tailwind CSS, React Router, Node.js, Express.js, MongoDB, JWT
    `
  },
  'email-verification': {
    title: '✅ Email Verification Tool – Accurate & Fast Email Validator',
    image: '/images/project22.png',
    description: `
The Email Verification Tool is a web-based utility designed to validate email addresses in real-time before use in marketing, registration, or communication. It reduces bounce rates and improves data quality.

🔧 Key Features
- Live Email Verification with instant results
- Validity, MX, and Format checks
- Disposable Email Detection
- Clean and responsive UI/UX
- Copyable Results with status badges

👨‍💻 My Role:
- Built a responsive React UI
- Integrated verification API using Axios
- Handled real-time result rendering, loading, and error states
- Created reusable components (input, form, result)

🖥️ Tech Stack:
React.js, Tailwind CSS, Axios
    `
  },
  'shopify-scraper': {
    title: '🛍️ Shopify Product Scraper – Extract Any Store’s Product Data Easily',
    image: '/images/project33.png',
    description: `
A developer utility tool to scrape product data from any public Shopify-powered store. Useful for competitive analysis, quick product imports, or research.

🔧 Key Features
- Input any Shopify store domain
- Fetch product data from products.json API
- Instantly display title, price, and images
- Copy or Export product data (CSV/JSON - if implemented)
- Minimal, clean UI for quick use

👨‍💻 My Role:
- Designed a modern, functional UI in React
- Integrated scraping logic via REST API
- Implemented dynamic rendering, loading states, and error boundaries
- Added search/filtering of products

🖥️ Tech Stack:
React.js, Tailwind CSS, Node.js or third-party API
    `
  }
};

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = projectDetails[projectId];

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-zinc-900">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <button
          className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 transition rounded text-white"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-black text-white px-6 py-16">
      <button
        className="self-start mb-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 transition rounded text-white"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>
      <img
        src={project.image}
        alt={project.title}
        className="w-full max-w-3xl rounded-xl mb-8 shadow-xl border border-zinc-800"
      />
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center text-blue-400">{project.title}</h1>
      <pre className="whitespace-pre-wrap text-base md:text-lg leading-relaxed max-w-4xl bg-zinc-800 rounded-xl p-6 shadow-inner">
        {project.description}
      </pre>
    </div>
  );
};

export default ProjectDetail;
