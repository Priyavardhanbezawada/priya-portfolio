import React, { useState, useEffect } from "react";
import {
  BrainCircuit,
  BarChart3,
  Code2,
  Network,
  Globe,
  Database,
  Laptop,
  BadgeCheck,
} from "lucide-react";

const projects = [
  {
    title: "Syllabus Genius",
    description:
      "AI-powered application that converts syllabus PDFs into personalized study plans and generates learning resources.",
  },
  {
    title: "WhatsApp Reminder Bot",
    description: "Automates reminders through WhatsApp.",
  },
  {
    title: "Smart Car Parking System",
    description: "Provides real-time parking slot monitoring.",
  },
  {
    title: "Smart Farmer Ecosystem",
    description:
      "Integrates AI-based crop disease detection with dairy farm management.",
  },
];

const technologies = [
  {
    icon: BrainCircuit,
    title: "AI",
    subtitle: "Think Smarter",
  },
  {
    icon: BarChart3,
    title: "Data Science",
    subtitle: "Turn Data into Insights",
  },
  {
    icon: Code2,
    title: "Python",
    subtitle: "Code the Future",
  },
  {
    icon: Network,
    title: "Machine Learning",
    subtitle: "Learn. Predict. Solve.",
  },
  {
    icon: Globe,
    title: "Web Development",
    subtitle: "Build for the Web",
  },
  {
    icon: Database,
    title: "SQL",
    subtitle: "Manage Data Efficiently",
  },
];

export default function ExperienceHighlights() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#020d1c] px-4 py-12 sm:px-6 lg:px-10 md:py-16">
      
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-full w-full -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1450px]">

        {/* Heading */}
        <div className="mb-8 md:mb-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Experience{" "}
            <span className="text-cyan-400">Highlights</span>
          </h2>

          <div className="mx-auto mt-3 h-1 w-20 md:w-28 rounded-full bg-cyan-400 shadow-[0_0_15px_#00d9ff]" />
        </div>

        {/* Main Card */}
        <div className="relative overflow-hidden rounded-[20px] md:rounded-[28px] border border-cyan-500/70 bg-[#031225]/95 shadow-[0_0_35px_rgba(0,200,255,0.15)]">

          {/* Inner Border */}
          <div className="absolute inset-[1px] rounded-[19px] md:rounded-[27px] border border-cyan-400/10 pointer-events-none" />

          <div className="grid min-h-[400px] md:min-h-[520px] grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">

            {/* ================= LEFT CONTENT ================= */}
            <div className="relative px-5 py-6 md:px-7 md:py-9 lg:px-12 lg:py-9">

              {/* Vertical Cyan Line */}
              <div className="absolute left-4 top-6 bottom-6 w-1 rounded-full bg-cyan-400 shadow-[0_0_12px_#00d9ff] md:left-5 md:top-8 md:bottom-8 lg:left-8" />

              <div className="pl-5 md:pl-6 lg:pl-7">

                {/* Role */}
                <h3 className="mb-2 text-2xl md:text-3xl font-bold text-white">
                  AI Developer
                </h3>

                <p className="max-w-3xl text-xs md:text-sm lg:text-base leading-5 md:leading-6 text-slate-300">
                  Although I am currently a third-year B.Tech student and do
                  not have full-time industry experience yet, I have gained
                  significant practical experience through academic projects,
                  certifications, and self-learning. I have worked on several
                  projects that helped me develop skills in Artificial
                  Intelligence, Data Science, Machine Learning, Full-Stack
                  Development, and problem-solving.
                </p>

                {/* Key Projects */}
                <div className="mt-5 md:mt-7">
                  <SectionTitle
                    icon={<Laptop size={18} />}
                    title="Key Projects"
                  />

                  <div className="mt-2 md:mt-3 space-y-2 md:space-y-2.5">
                    {projects.map((project, index) => (
                      <div
                        key={index}
                        className="flex gap-2 md:gap-3 text-xs md:text-sm lg:text-[15px] leading-4 md:leading-5 text-slate-300"
                      >
                        <span className="mt-1.5 md:mt-2 h-2 w-2 md:h-2.5 md:w-2.5 shrink-0 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />

                        <p>
                          <strong className="font-bold text-white">
                            {project.title}
                          </strong>{" "}
                          – {project.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div className="mt-5 md:mt-7">
                  <SectionTitle
                    icon={<BadgeCheck size={18} />}
                    title="Certifications"
                  />

                  <p className="mt-2 md:mt-3 text-xs md:text-sm lg:text-[15px] leading-5 md:leading-6 text-slate-300">
                    Completed multiple certifications in AI, Machine Learning,
                    Python, SQL, Data Analysis, and Full-Stack Development.
                  </p>
                </div>

                {/* Skills */}
                <div className="mt-5 md:mt-7">
                  <SectionTitle
                    icon={<BarChart3 size={18} />}
                    title="Skills & Growth"
                  />

                  <p className="mt-2 md:mt-3 text-xs md:text-sm lg:text-[15px] leading-5 md:leading-6 text-slate-300">
                    Through these experiences, I have gained hands-on
                    experience in Python, machine learning, database
                    management, web development, API integration, and system
                    design. These experiences have improved my technical
                    skills, analytical thinking, teamwork, problem-solving
                    abilities, and project management skills, preparing me to
                    contribute effectively in a professional environment.
                  </p>
                </div>

              </div>
            </div>

            {/* ================= RIGHT CONTENT ================= */}
            <div className="relative flex min-h-[300px] md:min-h-[500px] items-center justify-center overflow-hidden px-4 py-6 md:px-5 md:py-10">

              {/* Background glow */}
              <div className="absolute right-5 md:right-10 top-10 md:top-20 h-48 md:h-72 w-48 md:w-72 rounded-full bg-blue-500/10 blur-[80px] md:blur-[100px]" />

              {/* Technology Cards */}
              <div className="absolute inset-0 hidden md:block">

                {/* AI */}
                <TechCard
                  item={technologies[0]}
                  className="left-[5%] top-[5%]"
                />

                {/* Data Science */}
                <TechCard
                  item={technologies[1]}
                  className="left-[45%] top-[1%]"
                />

                {/* Python */}
                <TechCard
                  item={technologies[2]}
                  className="right-[5%] top-[6%]"
                />

                {/* Machine Learning */}
                <TechCard
                  item={technologies[3]}
                  className="left-[2%] top-[30%]"
                />

                {/* Web Development */}
                <TechCard
                  item={technologies[4]}
                  className="right-[3%] top-[32%]"
                />

                {/* SQL */}
                <TechCard
                  item={technologies[5]}
                  className="right-[2%] bottom-[12%]"
                />
              </div>

              {/* ================= AI CHARACTER ================= */}
              <div className="relative z-10 mt-12 md:mt-24 flex items-center justify-center">
                <div className="relative">
                  {/* Glowing effect behind AI character */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl" />
                  
                  {/* AI Character SVG */}
                  <svg 
                    viewBox="0 0 200 200" 
                    className="w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 relative z-10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Robot head */}
                    <ellipse cx="100" cy="70" rx="45" ry="40" fill="#1e3a5f" stroke="#00d9ff" strokeWidth="2"/>
                    
                    {/* Robot face */}
                    <rect x="70" y="55" width="60" height="35" rx="5" fill="#0a1929" stroke="#00d9ff" strokeWidth="1.5"/>
                    
                    {/* Eyes */}
                    <circle cx="85" cy="68" r="8" fill="#00d9ff" className="animate-pulse"/>
                    <circle cx="115" cy="68" r="8" fill="#00d9ff" className="animate-pulse"/>
                    
                    {/* Antenna */}
                    <line x1="100" y1="30" x2="100" y2="15" stroke="#00d9ff" strokeWidth="2"/>
                    <circle cx="100" cy="12" r="5" fill="#00d9ff" className="animate-pulse"/>
                    
                    {/* Body */}
                    <rect x="75" y="95" width="50" height="40" rx="5" fill="#1e3a5f" stroke="#00d9ff" strokeWidth="2"/>
                    
                    {/* Arms */}
                    <rect x="55" y="100" width="20" height="8" rx="2" fill="#1e3a5f" stroke="#00d9ff" strokeWidth="1.5"/>
                    <rect x="125" y="100" width="20" height="8" rx="2" fill="#1e3a5f" stroke="#00d9ff" strokeWidth="1.5"/>
                    
                    {/* Chest display */}
                    <rect x="85" y="105" width="30" height="20" rx="3" fill="#0a1929" stroke="#00d9ff" strokeWidth="1"/>
                    <rect x="90" y="110" width="20" height="10" rx="2" fill="#00d9ff" opacity="0.5"/>
                    
                    {/* Connection lines */}
                    <line x1="55" y1="104" x2="40" y2="90" stroke="#00d9ff" strokeWidth="1" opacity="0.5"/>
                    <line x1="145" y1="104" x2="160" y2="90" stroke="#00d9ff" strokeWidth="1" opacity="0.5"/>
                    
                    {/* Floating particles */}
                    <circle cx="45" cy="60" r="3" fill="#00d9ff" opacity="0.6" className="animate-pulse"/>
                    <circle cx="155" cy="55" r="2" fill="#00d9ff" opacity="0.6" className="animate-pulse"/>
                    <circle cx="50" cy="130" r="2" fill="#00d9ff" opacity="0.6" className="animate-pulse"/>
                    <circle cx="150" cy="125" r="3" fill="#00d9ff" opacity="0.6" className="animate-pulse"/>
                  </svg>
                </div>
              </div>

              {/* Bottom Books */}
              <div className="absolute bottom-3 md:bottom-5 left-[4%] hidden md:block">
                <div className="space-y-1 text-center">

                  <div className="w-28 md:w-36 rotate-[-2deg] rounded-md bg-[#24374e] px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm font-semibold text-slate-200 shadow-lg">
                    Ideas
                  </div>

                  <div className="ml-1 w-28 md:w-36 rotate-[1deg] rounded-md bg-[#30435b] px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm font-semibold text-slate-200 shadow-lg">
                    Code
                  </div>

                  <div className="ml-2 w-28 md:w-36 rotate-[-1deg] rounded-md bg-[#354c61] px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm font-semibold text-emerald-300 shadow-lg">
                    Projects
                  </div>

                  <div className="ml-1 w-28 md:w-36 rotate-[1deg] rounded-md bg-[#725332] px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm font-semibold text-orange-300 shadow-lg">
                    Success
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* =========================================================
   SECTION TITLE
========================================================= */

function SectionTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2 md:gap-3">
      <span className="text-cyan-400 w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
        {icon}
      </span>

      <h4 className="text-lg md:text-xl font-bold text-cyan-400">
        {title}
      </h4>
    </div>
  );
}


/* =========================================================
   TECHNOLOGY CARD
========================================================= */

function TechCard({ item, className }: { item: typeof technologies[0]; className: string }) {
  const Icon = item.icon;

  return (
    <div
      className={`absolute w-[100px] md:w-[115px] lg:w-[125px] rounded-2xl border border-cyan-400/80 bg-[#04172b]/95 px-2 py-2 md:py-3 text-center shadow-[0_0_18px_rgba(0,200,255,0.18)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:shadow-[0_0_28px_rgba(0,220,255,0.35)] ${className}`}
    >
      <div className="flex justify-center text-cyan-300">
        <Icon size={35} strokeWidth={1.6} className="w-8 h-8 md:w-11 md:h-11" />
      </div>

      <p className="mt-1 md:mt-2 text-[10px] md:text-xs font-bold text-white">
        {item.title}
      </p>

      <p className="mt-0.5 md:mt-1 text-[8px] md:text-[9px] leading-2 md:leading-3 text-slate-400">
        {item.subtitle}
      </p>
    </div>
  );
}