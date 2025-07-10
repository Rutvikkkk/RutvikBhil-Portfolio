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
            className="first-project-wrapper cursor-pointer"
            onClick={() => navigate('/project/quickshop')}
            title="View QuickShop project details"
          >
            <div className="image-wrapper">
              <img src="/images/quickshop2.png" alt="QuickShop App Screenshot" />
            </div>
            <div className="text-content">
              <h2>QuickShop – Seamless Shopping Experience</h2>
              <p className="text-white-50 md:text-xl">
                   </p>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div
              className="project cursor-pointer"
              ref={libraryRef}
              onClick={() => navigate('/project/email-verification')}
              title="View Email Verification Platform details"
            >
              <div className="image-wrapper bg-[#FFEFDB]">
                <img
                  src="/images/project22.png"
                  alt="Email Verification Platform Screenshot"
                />
              </div>
              <h2>Email Verification Platform</h2>
              <p className="text-white-50 md:text-base mt-2">
               
              </p>
            </div>

            <div
              className="project cursor-pointer"
              ref={ycDirectoryRef}
              onClick={() => navigate('/project/shopify-scraper')}
              title="View Shopify Store Product Scraper details"
            >
              <div className="image-wrapper bg-[#FFE7EB]">
                <img
                  className="rounded-2xl"
                  src="/images/project33.png"
                  alt="Shopify Product Scraper Screenshot"
                />
              </div>
              <h2>Shopify Store – Product Scraper</h2>
              <p className="text-white-50 md:text-base mt-2">
                 </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
