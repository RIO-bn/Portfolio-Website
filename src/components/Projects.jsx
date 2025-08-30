import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    name: "Movie Ticket Reservation",
    link: "https://github.com/RIO-bn/TIXNATION-APP",
    description:
      "A Laravel-based movie ticket booking system with food ordering, studio selection, and receipt generation. Complete with Frontend and backend also have a machine learning algortihm to recommend movies. Packed with colorful and interactive ui and backend features like user authentication, role-based access control, and CRUD operations for movies, studios, and snacks.",
  },
  {
    name: "Sign Language Detection",
    link: "https://github.com/RIO-bn/Sign-langusge-detection-using-YOLO",
    description:
      "AI project using YOLO and R-CNN to detect Indonesian Sign Language (Bisindo) in real time.",
  },
  {
    name: "Streamlit app for Dasboard and sales furniture prediction",
    link: "https://github.com/RIO-bn/data-analaytics-projects",
    description:
      "A streamlit app that use machine learning model to predict furniture sales and visualize data using PowerBI.",
  },
    {
    name: "Personal Portfolio Website",
    link: "https://github.com/yourusername/water-tracker",
    description:
      "A personal portfolio website built with React and TailwindCSS to showcase projects and skills.",
  },
    {
    name: "Streamlit app for Sirosis prediction",
    link: "https://github.com/RIO-bn/Compbio",
    description:
      "A streamlit app taht use machine learning model to predict sirosis disease. this projects also have a dashboard to visualize the dataset that used to train the model.",
  },
    {
    name: "Willify",
    link: "https://github.com/RIO-bn/Willify",
    description:
      "A spotify clone app built with html, css, and javascript. ",
  },
    {
    name: "Architecture design using spark for real time comment analysis",
    link: "https://github.com/yourusername/water-tracker",
    description:
      "An architecture that i made to analyze real time comment using spark streaming and kafka as the message broker.",
  },

     {
    name: "Jarvis clone using python and livekit",
    link: "https://github.com/RIO-bn/Jarvis-voice-ai",
    description:
      "An AI assistant that can assist your daily activity, you can ask anything and it will answer you using livekit as the voice synthesizer and openai for the model. It can also interact with you using camera in livekit playground",
  },




];

const ProjectSection = () => {
  return (
    <section className="py-16 px-6 lg:px-20 bg-black text-white">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        My Projects
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-gray-900 border border-gray-700 shadow-lg rounded-2xl p-6 
                       hover:shadow-blue-500/30 hover:border-blue-500 transition duration-300"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-2 text-white">
              {project.name}
            </h3>
            <p className="text-gray-400 mb-4">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-400 font-medium hover:text-blue-300"
            >
              View Project <ExternalLink className="ml-2 w-4 h-4" />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
