"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import { HeroSectionOne } from "@/components/Hero";
import Feature from "@/components/Feature";
import ExperiencePageClient from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/footer";

const Page = () => {
  return (
    <>
      <Navbar />

      {/* Add ids for scroll navigation */}
      <section id="hero">
        <HeroSectionOne />
      </section>

      <section id="features">
        <Feature />
      </section>

      <section id="experience">
        <ExperiencePageClient />
      </section>

      <section id="gallery">
        <Gallery />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <section id="footer">
        <Footer />
      </section>
    </>
  );
};

export default Page;
