import { useState } from "react";
import UnicornScene from "unicornstudio/react";
import { FaGithub } from "react-icons/fa";
import Loader from "./ui/Loader";

const About = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <section id="About" className="about">
      <div className={`about-loader ${loaded ? "hidden" : ""}`}>
        <Loader />
      </div>

      <div className={`about-scene ${loaded ? "visible" : ""}`}>
        <UnicornScene
          projectId="PsORiTZXWrpPoMwGJq4W"
          width="100%"
          height="100vh"
          scale={1}
          dpi={1.5}
          onLoad={() => setLoaded(true)}
        />
      </div>

      <div className="github">
        <a href="https://github.com/chirag299051?tab=repositories">
          <FaGithub size={70} className="giticon" />
        </a>
      </div>
    </section>
  );
};

export default About;
