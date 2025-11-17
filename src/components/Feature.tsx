"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, HeartHandshake, MapPin, Globe, Brain, UserRound } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="flex flex-col items-start space-y-3 p-6 rounded-xl bg-white hover:shadow-lg transition-shadow duration-300"
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="p-3 bg-blue-50 rounded-lg"
      >
        {icon}
      </motion.div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default function Feature() {
  const features = [
  {
    icon: <UserRound className="w-6 h-6 text-emerald-700" />,
    title: "Experienced Psychotherapy",
    description:
      "Offering over a decade of professional counseling experience with clients from diverse cultural and personal backgrounds."
  },
  {
    icon: <Brain className="w-6 h-6 text-emerald-700" />,
    title: "Neuropsychological Expertise",
    description:
      "Integrating evidence-based neuropsychology to help clients understand their emotions, behavior patterns, and cognitive processes."
  },
  {
    icon: <Globe className="w-6 h-6 text-emerald-700" />,
    title: "Worldwide Online Practice",
    description:
      "Providing flexible sessions across time zones, ensuring accessible support for clients living internationally or traveling frequently."
  },
  {
    icon: <MapPin className="w-6 h-6 text-emerald-700" />,
    title: "Based in Chiang Mai, Thailand",
    description:
      "Therapeutic services grounded in a stable practice location, welcoming clients from all regions through secure online sessions."
  },
  {
    icon: <Mail className="w-6 h-6 text-emerald-700" />,
    title: "Direct Communication",
    description:
      "Easy and professional communication via email for scheduling, inquiries, and ongoing support throughout your healing journey."
  },
  {
    icon: <HeartHandshake className="w-6 h-6 text-emerald-700" />,
    title: "Compassionate, Client-Focused Care",
    description:
      "A warm and supportive therapeutic approach tailored to each individual's needs, cultural background, and personal goals."
  }
];

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6 lg:sticky lg:top-8"
          > 
            
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
            >
             Professional Mental Health Care{" "}
<span className="block mt-2">trusted by clients worldwide</span>{" "}
<span className="block mt-2">across cultures and time zones</span>

            </motion.h1>
 
          </motion.div>

          {/* Right Column - Feature Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}