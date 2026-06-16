import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);
  const navigate = useNavigate();

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase scroll-mt-[10vh] min-h-screen">
      <div className="w-full">
        <h1 className="section-title text-3xl md:text-4xl font-bold mb-8 text-center text-white">
          Featured Projects
        </h1>
        <div className="showcaselayout">
          <div
            ref={rydeRef}
            className="first-project-wrapper group cursor-pointer border border-zinc-900 bg-zinc-950/40 p-5 rounded-2xl hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-500"
            onClick={() => navigate('/project/quickshop')}
            title="View QuickShop project details"
          >
            <div className="image-wrapper overflow-hidden rounded-xl">
              <img 
                src="/images/quickshop2.png" 
                alt="QuickShop App Screenshot" 
                className="group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="text-content">
              <div className="flex flex-wrap gap-2 mt-4">
                {["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"].map(tech => (
                  <span key={tech} className="px-3 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium">{tech}</span>
                ))}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mt-3 text-white group-hover:text-cyan-400 transition-colors">
                QuickShop – Seamless Shopping Experience
              </h2>
              <p className="text-gray-400 md:text-lg leading-relaxed mt-2">
                A sleek, full-featured MERN stack e-commerce web application with a live pricing cart, robust JWT authentication, search/filter systems, and an interactive admin dashboard for managing products and orders.
              </p>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden flex flex-col gap-6 xl:w-[40%]">
            <div
              className="project group cursor-pointer border border-zinc-900 bg-zinc-950/40 p-4 rounded-2xl hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-500"
              ref={libraryRef}
              onClick={() => navigate('/project/email-verification')}
              title="View Email Verification Platform details"
            >
              <div className="image-wrapper bg-[#FFEFDB] overflow-hidden rounded-xl">
                <img
                  src="/images/project22.png"
                  alt="Email Verification Platform Screenshot"
                  className="group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {["React.js", "Tailwind CSS", "Axios", "REST API"].map(tech => (
                  <span key={tech} className="px-2 py-0.5 text-[11px] rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 font-medium">{tech}</span>
                ))}
              </div>
              <h2 className="text-lg md:text-xl font-semibold mt-2 text-white group-hover:text-purple-400 transition-colors">
                Email Verification Platform
              </h2>
              <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                A real-time email validator that verifies format, MX records, and filters disposable domains using API endpoints. Features custom statuses, interactive inputs, and instant badge feedback.
              </p>
            </div>

            <div
              className="project group cursor-pointer border border-zinc-900 bg-zinc-950/40 p-4 rounded-2xl hover:border-pink-500/30 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)] transition-all duration-500"
              ref={ycDirectoryRef}
              onClick={() => navigate('/project/shopify-scraper')}
              title="View Shopify Store Product Scraper details"
            >
              <div className="image-wrapper bg-[#FFE7EB] overflow-hidden rounded-xl">
                <img
                  className="rounded-xl group-hover:scale-[1.03] transition-transform duration-500"
                  src="/images/project33.png"
                  alt="Shopify Product Scraper Screenshot"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {["React.js", "Tailwind CSS", "JSON Parser", "Node.js"].map(tech => (
                  <span key={tech} className="px-2 py-0.5 text-[11px] rounded-full bg-pink-500/10 text-pink-300 border border-pink-500/20 font-medium">{tech}</span>
                ))}
              </div>
              <h2 className="text-lg md:text-xl font-semibold mt-2 text-white group-hover:text-pink-400 transition-colors">
                Shopify Store – Product Scraper
              </h2>
              <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                A handy developer utility tool that extracts complete product catalog details from any public Shopify domain, displaying prices, media links, and titles in a structured, filterable dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
