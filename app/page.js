"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./styles/rubrik-motion.css";

import Header from "./components/header";
import Hero from "./components/hero";
import Mouse3DEffects from "./components/Mouse3DEffects";
import dynamic from "next/dynamic";

const About = dynamic(() => import("./components/about"));
const Skills = dynamic(() => import("./components/skills"));
const Services = dynamic(() => import("./components/services"));
const Resume = dynamic(() => import("./components/resume"));
const Gallery = dynamic(() => import("./components/gallery"));
const Testimonial = dynamic(() => import("./components/testimonial"));
const Blog = dynamic(() => import("./components/blog"));
const Contact = dynamic(() => import("./components/contact"));
const Footer = dynamic(() => import("./components/footer"));

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 650, easing: "ease-out-cubic", offset: 60, once: true });
  }, []);

  return (
    <>
      <Mouse3DEffects />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Resume />
        <Skills />
        <Services />
        <Gallery />
        <Testimonial />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
