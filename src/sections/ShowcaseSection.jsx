import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const featuredRef = useRef(null);
  const cardARef = useRef(null);
  const cardBRef = useRef(null);
  const navigate = useNavigate();

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    const cards = [featuredRef.current, cardARef.current, cardBRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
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
        <h1 className="section-title text-3xl md:text-4xl font-bold mb-2 text-center text-white">
          Featured Projects
        </h1>
        <p className="text-center text-white-50 mb-12 max-w-2xl mx-auto">
          A mix of client work and the product I build day-to-day as a frontend developer.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-8">
          <div
            ref={featuredRef}
            className="project cursor-pointer"
            onClick={() => navigate("/project/simplifyte-app")}
            title="View Simplifyte App project details"
          >
            <div className="xl:h-[35vh] md:h-52 lg:h-72 h-64 relative rounded-xl overflow-hidden mb-5 bg-[#0b1220]">
              <img src="/images/appsimplifyte.png" alt="Simplifyte workflow management app dashboard" className="w-full h-full object-cover object-top rounded-xl border border-white/10" />
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge">Production Product</span>
              {/* <span className="badge">Frontend Lead</span> */}
            </div>
            <h2 className="text-xl lg:text-2xl font-semibold mb-2 text-white">Simplifyte &mdash; Workflow Management SaaS</h2>
            <p className="text-white-50 md:text-base">
              The core product I work on full-time. A centralized workspace for professional
              service teams. I own the frontend architecture and build features end-to-end.
            </p>
          </div>

          <div
            className="project cursor-pointer"
            ref={cardARef}
            onClick={() => navigate("/project/valleyview-homestay")}
            title="View Valleyview Homestay project details"
          >
            <div className="xl:h-[35vh] md:h-52 lg:h-72 h-64 relative rounded-xl overflow-hidden mb-5 bg-[#1a1a1a]">
              <img src="/images/project-valleyview.jpg" alt="Valleyview Homestay website homepage" className="w-full h-full object-cover object-top rounded-xl border border-white/10" />
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge">Client Project</span>
            </div>
            <h2 className="text-xl lg:text-2xl font-semibold mb-2 text-white">Valleyview Homestay</h2>
            <p className="text-white-50 md:text-base">
              A booking-focused website built for a homestay client to showcase rooms,
              amenities and drive direct reservations.
            </p>
          </div>

          <div
            className="project cursor-pointer"
            ref={cardBRef}
            onClick={() => navigate("/project/simplifyte-website")}
            title="View Simplifyte.com website details"
          >
            <div className="xl:h-[35vh] md:h-52 lg:h-72 h-64 relative rounded-xl overflow-hidden mb-5 bg-[#f1f3f7]">
              <img src="/images/project-simplifyte-web.jpg" alt="Simplifyte.com marketing website homepage" className="w-full h-full object-cover object-top rounded-xl border border-white/10" />
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge">Company Website</span>
            </div>
            <h2 className="text-xl lg:text-2xl font-semibold mb-2 text-white">Simplifyte.com &mdash; Marketing Site</h2>
            <p className="text-white-50 md:text-base">
              The public-facing marketing website for Simplifyte, built to explain the
              product and convert visitors into signups.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
