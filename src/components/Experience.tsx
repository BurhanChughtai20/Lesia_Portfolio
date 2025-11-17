"use client"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/ui/Carousel"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/ui/dialog"
import { Button } from "@/ui/button" 

const workExperience = [
  {
    id: 1,
    title: "Psychotherapist / Neuropsychologist",
    company: "Private Practice (Online & In-person)",
    period: "February 2014 – Present | Ukraine → Germany → Thailand",
    description: "Providing psychotherapy for adults, adolescents, and children with multicultural and international clients.",
    responsibilities: [
      "Provide psychotherapy for adults, adolescents, and children in Ukrainian, Russian, and English.",
      "Specialize in trauma, emotional regulation, anxiety, and identity issues.",
      "Offer online therapy for clients in international relocation and crisis adaptation.",
      "Integrate Jungian, psychodynamic, and art-based techniques in therapy."
    ],
  },
  {
    id: 2,
    title: "Research Associate, Department of Psychology",
    company: "Heinrich Heine University Düsseldorf",
    period: "2022",
    description: "Contributed to affective neuroscience and loneliness research projects.",
    responsibilities: [
      "Conducted research on emotional and cognitive processes.",
      "Supported scientific studies and publications in psychology."
    ],
  },
  {
    id: 3,
    title: "Crisis Psychologist",
    company: "Crisis Helpline, Ukraine (Hotline Support Service)",
    period: "October 2019 – June 2020",
    description: "Provided immediate emotional support for individuals in acute crisis.",
    responsibilities: [
      "Supported individuals experiencing suicidal ideation and acute distress.",
      "Developed stabilization scripts and psychoeducational materials.",
      "Collaborated with NGOs to improve public mental health response systems."
    ],
  },
  {
    id: 4,
    title: "Psychotherapist (Child Shelter)",
    company: "Municipal Child Protection Center, Chernivtsi",
    period: "September 2016 – April 2018",
    description: "Therapy for children and teens from disadvantaged backgrounds.",
    responsibilities: [
      "Conducted trauma recovery and attachment-focused therapy.",
      "Provided behavioral support and consultation for caregivers and staff."
    ],
  },
  {
    id: 5,
    title: "Psychologist (Corporate & Educational Sector)",
    company: "Lider Nova",
    period: "September 2012 – July 2013",
    description: "Led training programs for staff and educators on mental well-being.",
    responsibilities: [
      "Focused on communication, motivation, and team well-being.",
      "Conducted workshops and group training sessions."
    ],
  },
  {
    id: 6,
    title: "Graphic & 3D Designer",
    company: "WoodMetalGlass",
    period: "April 2013 – June 2016",
    description: "Designed promotional materials, product catalogs, and visuals using design psychology principles.",
    responsibilities: [
      "Created visually compelling graphics and 3D designs.",
      "Applied principles of color, layout, and perception in design."
    ],
  },
];


const education = [
  {
    degree: "Advanced Training in Neuropsychotherapy",
    institution: "Vienna Institute of Neuropsychotherapy",
    period: "2023",
    description:
      "Completed advanced training in neuropsychotherapy, focusing on clinical techniques for assessing and supporting cognitive and emotional functioning."
  },
  {
    degree: "Specialist in Psychotherapy",
    institution: "International Institute of Deep Psychology",
    period: "2017",
    description:
      "Gained specialized expertise in psychotherapy approaches, including trauma-informed care, emotional regulation, and psychodynamic techniques."
  },
  {
    degree: "Bachelor’s in Philosophy",
    institution: "Chernivtsi National University (Ukraine)",
    period: "2013",
    description:
      "Completed undergraduate studies in philosophy, developing critical thinking, analytical reasoning, and a foundational understanding of human behavior and ethics."
  }
];
export default function ExperiencePageClient() {
  return (
    <div className="pt-10"> 

      {/* Work Experience */}
      <section className="container mx-auto ">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 ">Work Experience</h2>
          <p className="text-xl text-slate-600  max-w-3xl mx-auto">
             My professional journey in psychotherapy, neuropsychology, and mental health care across international and multicultural settings.
          </p>
        </div>

        <div className="max-w-8xl mx-auto">
          {workExperience.map((job, index) => (
            <div
              key={job.company + job.period}
              className="mb-16 relative pl-10 border-l-4 border-emerald-200 dark:border-emerald-800 last:mb-0 hover:border-emerald-400 transition-colors duration-300"
            >
              <div className="absolute w-5 h-5 bg-emerald-600  rounded-full -left-[10px] top-0"></div>
              <span className="text-lg font-medium text-slate-500  ">{job.period}</span>
              <h3 className="text-3xl font-bold mt-2 text-slate-900 ">{job.title}</h3>
              <h4 className="text-xl font-semibold text-slate-700 mb-4">{job.company}</h4>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">{job.description}</p>
              <div className="mt-6">
                <h5 className="text-lg font-semibold mb-3 text-slate-800">Key Responsibilities:</h5>
                <ul className="list-disc pl-6 space-y-2 text-lg text-slate-600">
                  {job.responsibilities.map((responsibility, i) => (
                    <li key={i} className="leading-relaxed">{responsibility}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="container mx-auto mt-40">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">Education</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            My academic background and educational achievements.
          </p>
        </div>

        <div className="max-w-8xl mx-auto">
          {education.map((edu, index) => (
            <div
              key={edu.institution + edu.period}
              className="mb-12 relative pl-10 border-l-4 border-emerald-200 dark:border-emerald-800 last:mb-0 hover:border-emerald-400 transition-colors duration-300"
            >
              <div className="absolute w-5 h-5 bg-emerald-600 dark:bg-emerald-400 rounded-full -left-[10px] top-0"></div>
              <span className="text-lg font-medium text-slate-500">{edu.period}</span>
              <h3 className="text-3xl font-bold mt-2 text-slate-900">{edu.degree}</h3>
              <h4 className="text-xl font-semibold text-slate-700 mb-4">{edu.institution}</h4>
              <p className="text-lg text-slate-600 leading-relaxed">{edu.description}</p>
            </div>
          ))}
        </div>
      </section> 
    </div>
  )
}