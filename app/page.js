"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "./components/header";
import Hero from "./components/hero";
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
    AOS.init({ duration: 450, once: true });
  }, []);

  return (
    <>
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
