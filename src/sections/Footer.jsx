import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <a
            href="/Rutvik_Bhil_Resume.pdf"
            download
            className="text-blue-400 hover:underline hover:text-blue-600 font-semibold transition"
          >
            Download Resume
          </a>
        </div>
        <div className="socials">
          {socialImgs.map((socialImg, index) => (
            <a
              key={index}
              href={socialImg.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
              title={
                socialImg.name.charAt(0).toUpperCase() + socialImg.name.slice(1)
              }
            >
              <img src={socialImg.imgPath} alt={socialImg.name + " icon"} />
            </a>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Rutvik Bhil. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
