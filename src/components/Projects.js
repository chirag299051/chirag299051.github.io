import React from "react";
import { projects } from "../data";
import Card from "./ui/Card";
const Projects = () => {
  return (
    <section id="Projects" className="projects">
      <div className="projects-container">
        <h2>Projects</h2>
        <div className="project-cards">
          {projects.map((project) => (
            <Card
              key={project.id}
              img={project.img}
              title={project.title}
              description={project.description}
              link={project.git}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;
