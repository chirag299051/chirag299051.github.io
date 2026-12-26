import { useState } from "react";
import UnicornScene from "unicornstudio/react";
import { FaGithub } from "react-icons/fa";
import Loader from "./ui/Loader";

const About = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <section id="About" className="about">
      {!loaded && <Loader />}
      <UnicornScene
        projectId="PsORiTZXWrpPoMwGJq4W"
        width="100%"
        height="100vh"
        scale={1}
        dpi={1.5}
        onLoad={() => setLoaded(true)}
      />
      <div className="github">
        <a href="https://github.com/chirag299051?tab=repositories">
          {/* <i className="fab fa-github git"></i> */}
          <FaGithub size={70} className="giticon" />
        </a>
      </div>
    </section>
  );
};
export default About;
