import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  sql,
  firebase,
  travel,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "MERN Stack Developer",
    icon: reactjs,
  },
  {
    title: "AI-Powered Solutions Developer",
    icon: backend,
  },
  {
    title: "Real-Time Application Developer",
    icon: creator,
  },
];

const technologies = [
  { name: "HTML 5", icon: html, category: "Markup & Styling" },
  { name: "CSS 3", icon: css, category: "Markup & Styling" },
  { name: "JavaScript", icon: javascript, category: "Programming Language" },
  { name: "React JS", icon: reactjs, category: "Framework & Stack" },
  { name: "Tailwind CSS", icon: tailwind, category: "Framework & Stack" },
  { name: "Node JS", icon: nodejs, category: "Framework & Stack" },
  { name: "MongoDB", icon: mongodb, category: "Framework & Stack" },
  { name: "git", icon: git, category: "Tool & IDE" },
  { name: "Sql", icon: sql, category: "Programming Language" },
  { name: "firebase", icon: firebase, category: "Framework & Stack" },
];

const experiences = [
  {
    title: "Front-End Web Developer Intern",
    company_name: "CodeClause",
    icon: starbucks, // Replace with actual icon if available
    iconBg: "#383E56",
    date: "Sept 2023 – Oct 2023",
    points: [
      "Built responsive front-end components with HTML, CSS, and JavaScript, reducing load times by 150ms.",
      "Optimized web interfaces through debugging and performance improvements for seamless functionality.",
      "HTML5, CSS3, JavaScript, ReactJS, Tailwind CSS"
    ],
  },
  {
    title: "Software Developer Mentor",
    company_name: "NxtWave",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Present",
    location: "Hyderabad, Telangana",
    points: [
      "Created visually appealing, user-friendly interfaces, using CSS grid and flexbox layouts for responsive design.",
      "Utilized react components & npm modules to develop modular, reusable UI elements for efficient front-end development.",
      "HTML, CSS, SCSS, JavaScript, Bootstrap, Tailwind CSS, React JS"
    ],
  }
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Akand Bharat",
    description:
      "The Bharat Cultural Explorer is an engaging AI-powered web tool designed to help users explore and compare the rich cultural diversity of India. The application offers an intuitive interface that lets users select different comparison types — such as States, Languages, or Castes — to gain unique cultural insights.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/roshansahu61/akhand-bharat",
    link: "https://akhand-bharat-1.vercel.app/",
  },
  {
    name: "JobPortal",
    description:
      "🌐 Job Portal A modern and responsive Job Portal web application designed to connect job seekers with employers. Built using Vite, Tailwind CSS, MongoDB Atlas and JavaScript , this portal offers a clean UI and efficient experience for both job applicants and recruiters.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "subbase",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/roshansahu61/Job-Portal",
    link: "https://job-portal-v7kw.vercel.app/",
  },
  {
    name: "Chat App",
    description:
      "ChatApp is a fully-featured real-time messaging application built using the powerful MERN stack (MongoDB, Express, React, Node.js) along with Socket.io for real-time communication and Zustand for state management. Styled using TailwindCSS and enhanced UI with DaisyUI, it provides a fast, modern, and responsive chat experience.",
    tags: [
      {
        name: "mern",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "express",
        color: "pink-text-gradient",
      },
      {
        name: "node",
        color: "orange-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/roshansahu61/Nexchat",
    link: "https://chat-szrq.onrender.com/"
  },
  {
    name: "TravelLodge",
    description:
      "A full-stack travel accommodation platform built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with integrated authentication, dynamic city listings, and Mapbox for location services.",
    tags: [
      {
        name: "mern",
        color: "blue-text-gradient",
      },
      {
        name: "react.js",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "orange-text-gradient",
      },
    ],
    image: travel,
    source_code_link: "https://github.com/roshansahu61/TravelLodge",
    link: "https://travellodge-5emi.onrender.com/"
  },
];

export { services, technologies, experiences, testimonials, projects };
