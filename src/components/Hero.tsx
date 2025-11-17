"use client";
import { motion } from "motion/react";
import Image from "next/image";
import HeroImg from "../../public/heroImg.jpg";

export function HeroSectionOne() {
  return (
    <div className="relative container mx-auto my-20 max-w-7xl px-6 md:px-6 lg:px-12">
      <div className="flex flex-col items-center justify-between gap-16 md:flex-row">
        
        {/* LEFT SIDE — TEXT CONTENT */}
       <div className="flex max-w-xl flex-col items-start justify-center">
  <h1 className="text-2xl font-semibold md:font-bold md:text-5xl lg:text-6xl leading-tight">
    {"Hi, I'm Psychotherapist & Neuropsychologist"
      .split(" ")
      .map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            duration: 0.3,
            delay: index * 0.1,
            ease: "easeInOut",
          }}
          className="mr-2 inline-block bg-gradient-to-r from-gray-900 to-emerald-700 bg-clip-text text-transparent"
        >
          {word}
        </motion.span>
      ))}
  </h1>


          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="mt-4 text-xs sm:text-sm lg:text-lg text-neutral-600"
          >
           Empathic and experienced psychotherapist with over 10 years of practice in individual and 
family counseling, crisis intervention, and child–adolescent psychotherapy. Specialized in 
trauma, depression, and emotional adaptation in migration and cross-cultural contexts. 
Combines deep psychological insight with creative methods such as art therapy, symbol 
drama, and neuropsychological approaches.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          > 
            <button className="w-52 rounded-lg border border-gray-300 bg-emerald-700  px-6 py-2 font-medium text-white cursor-pointer transition-all hover:-translate-y-0.5 hover:bg-emerald-600">
              Contact Support
            </button>
          </motion.div>
        </div>

        {/* RIGHT SIDE — IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 1.2 }}
          className="w-full max-w-xl rounded-2xl overflow-hidden border border-emerald-600 shadow-md"
        >
          <Image
            src={HeroImg}
            alt="Landing page preview"
            width={1200}
            height={800}
            className="w-full h-auto object-cover"
            priority
          />
        </motion.div>

      </div>
    </div>
  );
}
