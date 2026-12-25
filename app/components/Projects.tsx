"use client";
import React from "react";
import { Carattere } from "next/font/google";
import useData from "./../store";

const carattere = Carattere({
  subsets: ["latin"],
  weight: ["400"],
});

const Projects = () => {
  const { theme } = useData();
  return (
    <div className="py-20">
      <h4
        className={`text-4xl md:text-5xl flex justify-center ${theme ? "text-heading-light" : "text-heading-dark"}`}
      >
        Selected <span className={`px-3 ${carattere.className}`}>Work</span>
      </h4>
    </div>
  );
};

export default Projects;
