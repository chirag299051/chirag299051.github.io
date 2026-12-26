import sf from "./assets/sf.png";
import apex from "./assets/apex.png";
import lwc from "./assets/lwc.png";

import react from "./assets/react.svg";
import html from "./assets/html.svg";
import css from "./assets/css.svg";
import bootstrap from "./assets/bootstrap.svg";
import js from "./assets/js.svg";
import github from "./assets/github.png";
import mongodb from "./assets/mongodb.svg";
import node from "./assets/node.png";
import npm from "./assets/npm.png";

import sfPD1 from "./assets/sfPD1.jpg";
import sfAdmin from "./assets/sfAdmin.jpg";
import sfJS from "./assets/sfJS.jpg";

import connectio from "./assets/connectio.png";
import movie3 from "./assets/movie3.png";
import gmart from "./assets/gmart.png";
import weather from "./assets/weather.png";
import tic from "./assets/tic.png";
import housing from "./assets/housing.png";
import gtr from "./assets/gtr.png";
import mytunes from "./assets/my-tunes.png";
import aiagent from "./assets/ai-agent.png";

export const skills = [
  { id: 0, name: "Salesforce", img: sf },
  { id: 1, name: "Apex", img: apex },
  { id: 2, name: "LWC", img: lwc },

  { id: 3, name: "React", img: react },
  { id: 4, name: "Node js", img: node },
  { id: 5, name: "HTML", img: html },
  { id: 6, name: "CSS", img: css },
  // { id: 5, name: "Bootstrap", img: bootstrap },
  { id: 7, name: "Javascript", img: js },
  { id: 8, name: "MongoDB", img: mongodb },

  // { id: 7, name: "npm", img: npm },
  { id: 9, name: "Github", img: github },
];

export const certificates = [
  {
    id: 0,
    title: "Salesforce Platform Developer",
    img: sfPD1,
  },
  {
    id: 1,
    title: "Salesforce Platform Administrator",
    img: sfAdmin,
  },
  {
    id: 2,
    title: "Salesforce Javascript Developer",
    img: sfJS,
  },
];

export const projects = [
  // {
  //   id: 4,
  //   title: "Connectio",
  //   img: connectio,
  //   url: "https://connectio-okl1.onrender.com/",
  //   techArr: ["REACT", "EXPRESS", "MONGODB"],
  //   desc: "Social Media app.",
  //   type: "none;",
  // },
  {
    id: 0,
    title: "Candidate AI Agent",
    img: aiagent,
    url: "https://candidate-profile-agent-iota.vercel.app/",
    git: "https://github.com/chirag299051/Candidate-Profile-AI-Agent",
    techArr: ["REACT", "EXPRESS", "MONGODB", "GEMINI"],
    desc: "AI-powered Candidate Profile Agent.",
    type: "none;",
  },
  {
    id: 1,
    title: "MovieDB-v3",
    img: movie3,
    url: "https://moviedb-v3.onrender.com/",
    git: "https://github.com/chirag299051/movieDB-v3",
    techArr: ["REACT", "EXPRESS", "MONGODB"],
    desc: "Movie database app.",
    type: "none;",
  },
  {
    id: 2,
    title: "Housing App",
    img: housing,
    url: "https://housing-app.onrender.com/",
    git: "https://github.com/chirag299051/housing-app",
    techArr: ["REACT", "EXPRESS", "MONGODB"],
    desc: "Housing App using MERN Stack",
    type: "none;",
  },
  {
    id: 3,
    title: "Weather App",
    img: weather,
    url: "https://chirag299051.github.io/weather-app/",
    git: "https://github.com/chirag299051/weather-app",
    techArr: ["REACT", "Google Cloud Platform"],
    desc: "Get weather and news, all around the world.",
    type: "none;",
  },
  {
    id: 4,
    title: "Gmart",
    img: gmart,
    url: "https://gmart-c.firebaseapp.com/",
    git: "https://github.com/chirag299051/gmart",
    techArr: ["ANGULAR", "Firebase", "rxjs", "Bootstrap"],
    desc: "Ecommerce app - Grocery Mart.",
  },
  {
    id: 5,
    title: "My Tunes",
    img: mytunes,
    url: "https://chirag299051.github.io/my-tunes/",
    git: "https://github.com/chirag299051/my-tunes",
    techArr: ["REACT", "Javascript"],
    desc: "Learn Guitar with 75+ Hindi Songs.",
  },
  // {
  //   id: 5,
  //   title: "Tic tac toe",
  //   img: tic,
  //   url: "https://chirag299051.github.io/tic-tac-toe/",
  //   git: "https://github.com/chirag299051/tic-tac-toe",
  //   techArr: ["REACT", "Javascript"],
  //   desc: "Tic-tac-toe game.",
  // },
];
