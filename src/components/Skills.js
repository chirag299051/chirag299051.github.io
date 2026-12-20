import { skills } from "../data";
import { certificates } from "../data";
import th from "../assets/th.png";
import Card from "./ui/Card";
import Skill from "./ui/Skill";
const Skills = () => {
  return (
    <section id="Skills" className="skills">
      <div className="panels-container">
        <div className="panels">
          <div className="skills-section">
            <h3>Skills</h3>
            <div className="panel skills-panel">
              <div
                style={{
                  margin: "auto",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {skills.map((skill) => {
                  return <Skill key={skill.id} {...skill} />;
                })}
              </div>
            </div>
          </div>
          <div className="trailhead-section">
            <h3>Trailhead</h3>
            <div className="panel trailhead-panel">
              <img src={th} alt="th" />
            </div>
          </div>
        </div>
      </div>
      <div className="skills-certifications">
        <h3>Certifications</h3>
        <div className="certificate-container">
          {certificates.map((certificate) => (
            <Card
              key={certificate.id}
              img={certificate.img}
              title={certificate.title}
              description={certificate.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;
