"use client";

import React, { useState, useEffect } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaPhoneAlt,
  FaDownload,
  FaBars,
  FaTimes,
  FaInstagram,
  FaCode,
  FaDatabase,
  FaCloud,
  FaTerminal,
  FaPalette,
  FaRobot,
  FaServer,
  FaMobileAlt,
  FaArrowLeft,
  FaArrowRight,
  FaGraduationCap,
  FaBriefcase,
  FaCogs,
  FaLaptopCode,
  FaBrain,
  FaChartLine,
  FaLock,
  FaGlobe,
  FaUser,
  FaTools,
  FaLayerGroup,
  FaProjectDiagram,
  FaCertificate,
  FaTrophy,
  FaLightbulb,
  FaCar,
  FaPaperPlane,
  FaFolder,
  FaProjectDiagram as FaProject,
  FaUsers,
  FaFileAlt,
  FaRocket,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG } from "./emailjs-config";
import ExperienceHighlights from "./ExperienceHighlights";
import PersonalProfile from "./PersonalProfile";

const personalInfo = {
  name: "BEZAWADA PRIYAVARDHAN",
  role: "Artificial Intelligence & Data Science  | Cloud Computing | AI Enthusiast",
  email: "priyavardhan.bezawada@gmail.com",
  phone: "+916303604865",
  github: "https://github.com/Priyavardhanbezawada",
  linkedin: "https://www.linkedin.com/in/priya-vardhan-bezawada-24eu01009",
  instagram: "https://www.instagram.com/priyavardhanbezawada/",
  resume: "/priya vardhan resume.pdf",
  profileImage: "/profile.jpg",
  greeting: "Hello, I'm",
  description: "Passionate about building intelligent solutions, solving real-world problems, and creating a positive impact through technology.",
  stats: [
    { value: "5+", label: "Projects" },
    { value: "3+", label: "Certifications" },
    { value: "AI/DS", label: "Focus Area" },
    { value: "100%", label: "Learning Mindset" }
  ]
};

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');
  const [projectIndex, setProjectIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(340);
  const [toolkitIndex, setToolkitIndex] = useState(0);
  const [toolkitCardWidth, setToolkitCardWidth] = useState(320);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    emailjs
      .sendForm(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        e.target as HTMLFormElement,
        EMAILJS_CONFIG.PUBLIC_KEY
      )
      .then(
        (result) => {
          setFormStatus('Message sent successfully!');
          setFormData({ name: '', email: '', message: '' });
        },
        (error) => {
          setFormStatus('Failed to send message. Please try again.');
          console.error(error);
        }
      );
  };

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Leadership", href: "#leadership" },
    { name: "Contact", href: "#contact" },
  ];

  const projects = [
    {
      title: "Edu-AR",
      description:
        "Android AR science lab built under EPICS (community-service engineering) for rural government schools, targeting Class 10 Physics and Chemistry. Built with Unity, AR Foundation, and Blender — brings abstract science concepts to life through augmented reality for students with limited lab access.",
      icon: ""
    },
    {
      title: "Smart Dairy Farm Ecosystem",
      description:
        "Full-stack dairy farm management platform (Vardhan Dairy Farm) built with Next.js, Firebase, and Firestore — an eleven-collection schema covering cattle records, milk yield, and farm operations, paired with a Node.js/Express/MongoDB backend using MVC architecture for scalable farm data management.",
      icon: ""
    },
    {
      title: "Syllabus Genius",
      description:
        "Built an AI-powered study planner that extracts syllabus content from university PDF documents using NLP techniques and generates personalized learning roadmaps with curated educational resources and YouTube tutorials.",
      icon: ""
    },
    {
      title: "WhatsApp Reminder Bot",
      description:
        "Developed a WhatsApp automation bot using the Baileys library to schedule reminders and notifications through chat commands while ensuring complete local execution and user privacy.",
      icon: ""
    },
    {
      title: "Smart Car Parking System",
      description:
        "Designed and developed an IoT-based smart parking solution using sensors and embedded systems to monitor parking slot availability in real time. Integrated LCD displays and alert mechanisms to improve parking efficiency.",
      icon: ""
    }
  ];

  const moveProjects = (direction: number) => {
    const visibleCards = !isMounted || typeof window === 'undefined' ? 3 : window.innerWidth <= 480 ? 1 : window.innerWidth <= 768 ? 1 : window.innerWidth <= 1100 ? 2 : 3;
    const maxIndex = projects.length - visibleCards;
    
    setProjectIndex(prev => {
      const newIndex = prev + direction;
      return Math.max(0, Math.min(newIndex, maxIndex));
    });
  };

  const getProjectGap = () => {
    if (!isMounted || typeof window === 'undefined') return 12;
    if (window.innerWidth <= 768) return 8;
    return 12;
  };

  const goToProject = (index: number) => {
    setProjectIndex(index);
  };

  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEndX(e.changedTouches[0].clientX);
    const difference = touchStartX - touchEndX;
    
    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        moveProjects(1); // Swipe left
      } else {
        moveProjects(-1); // Swipe right
      }
    }
  };

  // Handle window resize to update card width
  useEffect(() => {
    const updateCardWidth = () => {
      if (!isMounted || typeof window === 'undefined') return;
      if (window.innerWidth <= 480) {
        setCardWidth(300);
      } else if (window.innerWidth <= 768) {
        setCardWidth(320);
      } else if (window.innerWidth <= 1100) {
        setCardWidth(370);
      } else {
        setCardWidth(340);
      }
    };

    updateCardWidth();
    window.addEventListener('resize', updateCardWidth);
    return () => window.removeEventListener('resize', updateCardWidth);
  }, [isMounted]);

  const toolkitData = [
    {
      title: "Artificial Intelligence & Data Science",
      titleColor: "text-purple-400",
      icon: <FaRobot />,
      skills: ["Machine Learning", "Supervised Learning", "Data Analysis", "Data Visualization", "Natural Language Processing (NLP)", "Prompt Engineering", "Vertex AI", "Pandas", "NumPy", "Scikit-learn"]
    },
    {
      title: "Cloud & Deployment",
      titleColor: "text-orange-400",
      icon: <FaCloud />,
      skills: ["Firebase Hosting", "GitHub Pages"]
    },
    {
      title: "Development Tools",
      titleColor: "text-blue-400",
      icon: <FaTools />,
      skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"]
    },
    {
      title: "Operating Systems",
      titleColor: "text-pink-400",
      icon: <FaTerminal />,
      skills: ["Windows", "Linux (Basic)", "Android"]
    },
    {
      title: "Frontend Development",
      titleColor: "text-purple-400",
      icon: <FaCode />,
      skills: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"]
    },
    {
      title: "Backend & Database",
      titleColor: "text-green-400",
      icon: <FaServer />,
      skills: ["Python", "Node.js", "FastAPI", "PostgreSQL"]
    },
    {
      title: "Design & Documentation",
      titleColor: "text-pink-400",
      icon: <FaPalette />,
      skills: ["UI/UX Design", "Documentation", "Responsive Design"]
    },
    {
      title: "Development Tools",
      titleColor: "text-orange-400",
      icon: <FaLaptopCode />,
      skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"]
    }
  ];

  const getToolkitVisible = () => {
    if (!isMounted || typeof window === 'undefined') return 4;
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1150) return 2;
    return 4;
  };

  const getToolkitGap = () => {
    if (!isMounted || typeof window === 'undefined') return 28;
    if (window.innerWidth <= 768) return 16;
    return 28;
  };

  const getToolkitMax = () => {
    if (!isMounted) return 0;
    return Math.max(0, toolkitData.length - getToolkitVisible());
  };

  const moveToolkit = (direction: number) => {
    const max = getToolkitMax();
    setToolkitIndex(prev => {
      const newIndex = prev + direction;
      return Math.max(0, Math.min(newIndex, max));
    });
  };

  const goToToolkit = (index: number) => {
    setToolkitIndex(index);
  };

  const [toolkitTouchStartX, setToolkitTouchStartX] = useState(0);
  const [toolkitTouchEndX, setToolkitTouchEndX] = useState(0);

  const handleToolkitTouchStart = (e: React.TouchEvent) => {
    setToolkitTouchStartX(e.touches[0].clientX);
  };

  const handleToolkitTouchEnd = (e: React.TouchEvent) => {
    setToolkitTouchEndX(e.changedTouches[0].clientX);
    const difference = toolkitTouchStartX - toolkitTouchEndX;
    
    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        moveToolkit(1); // Swipe left
      } else {
        moveToolkit(-1); // Swipe right
      }
    }
  };

  // Handle window resize to update toolkit card width
  useEffect(() => {
    const updateToolkitCardWidth = () => {
      if (!isMounted || typeof window === 'undefined') return;
      if (window.innerWidth <= 480) {
        setToolkitCardWidth(300);
      } else if (window.innerWidth <= 768) {
        setToolkitCardWidth(320);
      } else if (window.innerWidth <= 1150) {
        setToolkitCardWidth(370);
      } else {
        setToolkitCardWidth(320);
      }
    };

    updateToolkitCardWidth();
    window.addEventListener('resize', updateToolkitCardWidth);
    return () => window.removeEventListener('resize', updateToolkitCardWidth);
  }, [isMounted]);

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-xl">
            {personalInfo.name}
          </h1>

          {/* Desktop Navigation */}
          <div className="space-x-6 hidden md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-purple-400 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Let's Connect Button */}
          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full text-white font-semibold hover:opacity-90 transition-opacity"
          >
            <FaPaperPlane />
            Let's Connect
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-gray-800">
            <div className="flex flex-col items-center py-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg hover:text-purple-400 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full text-white font-semibold"
              >
                <FaPaperPlane />
                Let's Connect
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Text Content - Left Side */}
          <div className="text-center md:text-left flex-1 order-2 md:order-1">
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-2">
              {personalInfo.greeting}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4">
              <span className="text-white">BEZAWADA</span>
              <br />
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                PRIYAVARDHAN
              </span>
            </h1>

            <p className="text-gray-300 text-base md:text-lg max-w-3xl mb-4 md:mb-6">
              {personalInfo.role}
            </p>

            <p className="text-gray-400 text-sm md:text-base max-w-2xl mb-6 md:mb-8">
              {personalInfo.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center md:justify-start mb-6 md:mb-8">
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 md:px-6 md:py-3 bg-white text-black rounded-xl flex items-center gap-2 hover:bg-gray-200 transition-colors duration-200 transform hover:scale-105 justify-center text-sm md:text-base"
              >
                <FaDownload />
                View Resume
              </a>

              <a
                href={personalInfo.resume}
                download="priya_vardhan_resume.pdf"
                className="px-5 py-2.5 md:px-6 md:py-3 border border-white rounded-xl flex items-center gap-2 hover:bg-white hover:text-black transition-colors duration-200 transform hover:scale-105 justify-center text-sm md:text-base"
              >
                <FaDownload />
                Download Resume
              </a>

              <a
                href="#projects"
                className="px-5 py-2.5 md:px-6 md:py-3 border border-white rounded-xl flex items-center gap-2 hover:bg-white hover:text-black transition-colors duration-200 transform hover:scale-105 justify-center text-sm md:text-base"
              >
                <FaProject />
                Projects
              </a>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-3 md:gap-4 justify-center md:justify-start mb-6 md:mb-8">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-xl md:text-2xl text-gray-400 hover:text-blue-500 transition-colors"
              >
                <FaLinkedin />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="text-xl md:text-2xl text-gray-400 hover:text-white transition-colors"
              >
                <FaGithub />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-xl md:text-2xl text-gray-400 hover:text-purple-400 transition-colors"
              >
                <FaEnvelope />
              </a>
              <a
                href={`https://wa.me/${personalInfo.phone.replace('+', '')}`}
                target="_blank"
                rel="noreferrer"
                className="text-xl md:text-2xl text-gray-400 hover:text-green-500 transition-colors"
              >
                <FaPhoneAlt />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {personalInfo.stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <div className="text-xl md:text-2xl lg:text-3xl font-bold text-purple-400">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Image - Right Side */}
          <div className="flex-shrink-0 relative order-1 md:order-2">
            <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-96 rounded-full p-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 transition-all duration-300 transform hover:scale-105">
              <div className="w-full h-full rounded-full overflow-hidden bg-black">
                <img
                  src={personalInfo.profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect fill='%23111827' width='400' height='400'/%3E%3Ctext fill='%23a855f7' font-family='Arial' font-size='24' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3EProfile Image%3C/text%3E%3C/svg%3E";
                  }}
                />
              </div>
            </div>

            {/* "Small Steps Big Progress" Text */}
            <div className="absolute -bottom-4 md:-bottom-6 left-1/2 transform -translate-x-1/2 bg-purple-600/30 backdrop-blur-sm px-4 py-1.5 md:px-5 md:py-2 rounded-full border border-purple-500/50 shadow-lg">
              <p className="text-xs md:text-sm font-bold text-purple-200 whitespace-nowrap tracking-wide">
                priya vardhan
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* About */}
      <PersonalProfile />

      {/* Education */}
      <section id="education" className="relative overflow-hidden bg-[#0a0f1a] px-4 py-12 md:py-16 lg:py-20 sm:px-6 lg:px-10">
        
        {/* Background Effects */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 md:h-96 w-64 md:w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[100px] md:blur-[120px]" />
        <div className="pointer-events-none absolute right-5 md:right-10 bottom-5 md:bottom-10 h-48 md:h-64 w-48 md:w-64 rounded-full bg-blue-500/8 blur-[80px] md:blur-[100px]" />

        <div className="relative mx-auto max-w-[1400px]">

          {/* Header */}
          <div className="mb-8 md:mb-12 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-3">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <p className="text-base md:text-xl text-purple-300 font-semibold tracking-widest uppercase">
              Building a Better Tomorrow
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-center">

            {/* Left: Books & Graduation Cap */}
            <div className="flex flex-col items-center justify-center space-y-3 md:space-y-4 order-2 lg:order-1">
              {/* Graduation Cap */}
              <div className="text-5xl md:text-6xl lg:text-7xl">🎓</div>
              
              {/* Books Stack */}
              <div className="flex flex-col gap-1">
                <div className="w-28 md:w-32 bg-gradient-to-r from-purple-600 to-purple-800 rounded-md px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm text-white font-bold text-center shadow-lg transform -rotate-2">
                  AI
                </div>
                <div className="w-28 md:w-32 bg-gradient-to-r from-blue-600 to-blue-800 rounded-md px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm text-white font-bold text-center shadow-lg transform rotate-1 ml-2">
                  DATA SCIENCE
                </div>
                <div className="w-28 md:w-32 bg-gradient-to-r from-pink-600 to-pink-800 rounded-md px-2 md:px-3 py-1.5 md:py-2 text-xs md:text-sm text-white font-bold text-center shadow-lg transform -rotate-1 ml-1">
                  INNOVATION
                </div>
              </div>
            </div>

            {/* Center: Education Card */}
            <div className="relative order-1 lg:order-2">
              <div className="bg-gray-900/60 backdrop-blur-md rounded-2xl md:rounded-3xl border-2 border-purple-500/50 p-4 md:p-6 lg:p-8 shadow-2xl shadow-purple-500/20">
                
                {/* Inner Glow */}
                <div className="absolute inset-0 rounded-2xl md:rounded-3xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 pointer-events-none" />

                <div className="relative z-10">
                  {/* Degree */}
                  <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-purple-500/20 border border-purple-500/40 flex-shrink-0">
                      <FaGraduationCap className="text-xl md:text-2xl text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-xl font-bold text-white">
                        B.Tech in Artificial Intelligence & Data Science
                      </h3>
                    </div>
                  </div>

                  {/* Institution */}
                  <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                    <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-blue-500/20 border border-blue-500/40 flex-shrink-0">
                      <FaGlobe className="text-xl text-blue-400" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-blue-300">
                        Siddhartha Academy of Higher Education
                      </p>
                    </div>
                  </div>

                  {/* Years */}
                  <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                    <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-pink-500/20 border border-pink-500/40 flex-shrink-0">
                      <span className="text-lg md:text-xl text-pink-400">📅</span>
                    </div>
                    <div>
                      <p className="text-base md:text-lg font-semibold text-pink-300">
                        2024 - 2028
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="bg-gray-800/50 rounded-xl p-3 md:p-4 border border-gray-700/50">
                    <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                      I am currently pursuing a Bachelor of Technology in Artificial Intelligence and Data Science. Building a strong foundation in AI, data analytics, and innovative technologies to solve real-world problems.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Circuit Head & Keywords */}
            <div className="flex flex-col items-center justify-center space-y-4 md:space-y-6 order-3 lg:order-3">
              {/* Circuit Head */}
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full border-4 border-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm">
                  <div className="text-5xl md:text-6xl lg:text-7xl">🧠</div>
                </div>
                {/* Circuit Lines */}
                <div className="absolute -top-2 -right-2 w-6 h-6 md:w-8 md:h-8 border-2 border-purple-400 rounded-full bg-purple-500/20" />
                <div className="absolute -bottom-2 -left-2 w-4 h-4 md:w-6 md:h-6 border-2 border-blue-400 rounded-full bg-blue-500/20" />
                <div className="absolute top-1/2 -right-3 md:-right-4 w-3 h-3 md:w-4 md:h-4 border-2 border-pink-400 rounded-full bg-pink-500/20" />
              </div>

              {/* Keywords */}
              <div className="space-y-1 md:space-y-2 text-center">
                <div className="text-lg md:text-xl lg:text-2xl font-bold text-purple-400 tracking-wider">LEARN</div>
                <div className="text-lg md:text-xl lg:text-2xl font-bold text-blue-400 tracking-wider">BUILD</div>
                <div className="text-lg md:text-xl lg:text-2xl font-bold text-pink-400 tracking-wider">GROW</div>
                <div className="text-lg md:text-xl lg:text-2xl font-bold text-cyan-400 tracking-wider">CREATE</div>
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="mt-8 md:mt-12 text-center">
            <p className="text-sm md:text-lg text-purple-300 font-semibold tracking-widest uppercase">
              Knowledge Today | Innovation Tomorrow
            </p>
          </div>

        </div>
      </section>

      {/* Experience */}
      <ExperienceHighlights />

      {/* Leadership */}
      <section id="leadership" className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden py-12 md:py-20">
        
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Mountain silhouette */}
          <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-slate-800 to-transparent opacity-50" />
          
          {/* Glowing orbs */}
          <div className="absolute top-20 left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-40 right-20 w-80 h-80 bg-blue-500/15 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-6">
          
          {/* Header */}
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white mb-4">
              Leadership
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-purple-300 font-semibold tracking-widest uppercase">
              PEOPLE · INITIATIVES · IMPACT
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">
            
            {/* Left Sidebar */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-start space-y-6 md:space-y-8 order-2 lg:order-1">
              <div className="text-center lg:text-left">
                <p className="text-xl md:text-2xl font-bold text-purple-400 tracking-wider mb-2">
                  Lead
                </p>
                <p className="text-xl md:text-2xl font-bold text-blue-400 tracking-wider mb-2">
                  Build
                </p>
                <p className="text-xl md:text-2xl font-bold text-pink-400 tracking-wider mb-2">
                  Empower
                </p>
                <p className="text-xl md:text-2xl font-bold text-cyan-400 tracking-wider">
                  Together
                </p>
              </div>
              
              <div className="text-center lg:text-left mt-6 md:mt-8">
                <p className="text-sm md:text-lg font-semibold text-purple-300 tracking-widest uppercase">
                  LEARN
                </p>
                <p className="text-sm md:text-lg font-semibold text-blue-300 tracking-widest uppercase">
                  BUILD
                </p>
                <p className="text-sm md:text-lg font-semibold text-pink-300 tracking-widest uppercase">
                  LEAD
                </p>
                <p className="text-sm md:text-lg font-semibold text-cyan-300 tracking-widest uppercase">
                  CREATE IMPACT
                </p>
              </div>
            </div>

            {/* Center Card */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-2xl md:rounded-3xl border-2 border-purple-500/50 p-4 md:p-6 lg:p-8 shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-500">
                
                {/* Glowing border effect */}
                <div className="absolute inset-0 rounded-2xl md:rounded-3xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 pointer-events-none" />
                <div className="absolute inset-0 rounded-2xl md:rounded-3xl border border-purple-400/30 pointer-events-none" />
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 md:mb-6 gap-4">
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-purple-500/20 border-2 border-purple-400 flex-shrink-0">
                        <FaUsers className="text-2xl md:text-3xl text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-1">
                          AWS Student Builder Campus Leader
                        </h3>
                        <p className="text-sm md:text-base text-purple-300 font-semibold">
                          2026 · AWS Builder Center
                        </p>
                      </div>
                    </div>
                    
                    {/* AWS Logo placeholder */}
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xs md:text-sm">AWS</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 md:gap-3 mb-4 md:mb-6">
                    <span className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-800/80 border border-purple-400/50 rounded-full text-xs md:text-sm font-semibold text-white">
                      STUDENT LEADER
                    </span>
                    <span className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-800/80 border border-blue-400/50 rounded-full text-xs md:text-sm font-semibold text-white">
                      COMMUNITY BUILDER
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-4 md:mb-6">
                    Leading student engagement for the AWS Builder Center on campus — driving promotional design and community outreach for AWS events, creating decks and graphics for announcements, and managing community logistics to keep the builder community informed and active.
                  </p>

                  {/* Key Responsibilities */}
                  <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
                    <div className="flex items-start gap-2 md:gap-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-pink-500/20 border border-pink-400/50 flex-shrink-0">
                        <FaPalette className="text-lg md:text-xl text-pink-400" />
                      </div>
                      <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                        End-to-end design work — posters, banners, and event graphics reformatted for social platforms
                      </p>
                    </div>
                    
                    <div className="flex items-start gap-2 md:gap-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-blue-500/20 border border-blue-400/50 flex-shrink-0">
                        <FaFileAlt className="text-lg md:text-xl text-blue-400" />
                      </div>
                      <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                        Built and shipped multiple PowerPoint decks for AWS Builder Center announcements
                      </p>
                    </div>
                    
                    <div className="flex items-start gap-2 md:gap-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-purple-500/20 border border-purple-400/50 flex-shrink-0">
                        <FaUsers className="text-lg md:text-xl text-purple-400" />
                      </div>
                      <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                        Managed community data — cleaning and structuring builder alias records for onboarding
                      </p>
                    </div>
                  </div>

                  {/* Action Icons */}
                  <div className="flex justify-around pt-4 md:pt-6 border-t border-gray-700/50">
                    <div className="text-center">
                      <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-cyan-500/20 border border-cyan-400/50 mb-1 md:mb-2 mx-auto">
                        <FaRocket className="text-lg md:text-xl text-cyan-400" />
                      </div>
                      <p className="text-xs md:text-sm font-semibold text-cyan-300">INITIATE</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-purple-500/20 border border-purple-400/50 mb-1 md:mb-2 mx-auto">
                        <FaUsers className="text-lg md:text-xl text-purple-400" />
                      </div>
                      <p className="text-xs md:text-sm font-semibold text-purple-300">COLLABORATE</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-blue-500/20 border border-blue-400/50 mb-1 md:mb-2 mx-auto">
                        <FaChartLine className="text-lg md:text-xl text-blue-400" />
                      </div>
                      <p className="text-xs md:text-sm font-semibold text-blue-300">DRIVE IMPACT</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-end space-y-6 md:space-y-8 order-3 lg:order-3">
              <div className="text-center lg:text-right">
                <p className="text-xl md:text-2xl font-bold text-purple-400 tracking-wider mb-2">
                  STUDENTS
                </p>
                <p className="text-xl md:text-2xl font-bold text-blue-400 tracking-wider mb-2">
                  IDEAS
                </p>
                <p className="text-xl md:text-2xl font-bold text-pink-400 tracking-wider mb-2">
                  COMMUNITY
                </p>
                <p className="text-xl md:text-2xl font-bold text-cyan-400 tracking-wider">
                  A BRIGHTER TOMORROW
                </p>
              </div>
              
              {/* Books Stack */}
              <div className="flex flex-col gap-1 mt-6 md:mt-8">
                <div className="w-28 md:w-36 bg-gradient-to-r from-purple-600 to-purple-800 rounded-md px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-white font-bold text-center shadow-lg transform -rotate-2 border border-purple-400/30">
                  COMMUNITY
                </div>
                <div className="w-28 md:w-36 bg-gradient-to-r from-blue-600 to-blue-800 rounded-md px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-white font-bold text-center shadow-lg transform rotate-1 ml-2 border border-blue-400/30">
                  INNOVATION
                </div>
                <div className="w-28 md:w-36 bg-gradient-to-r from-pink-600 to-pink-800 rounded-md px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-white font-bold text-center shadow-lg transform -rotate-1 ml-1 border border-pink-400/30">
                  LEADERSHIP
                </div>
                <div className="w-28 md:w-36 bg-gradient-to-r from-cyan-600 to-cyan-800 rounded-md px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-white font-bold text-center shadow-lg transform rotate-2 ml-3 border border-cyan-400/30">
                  OPPORTUNITY
                </div>
              </div>
            </div>

          </div>

          {/* Footer Quote */}
          <div className="mt-8 md:mt-16 text-center">
            <p className="text-lg md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent px-4">
              "GREATER THINGS HAPPEN WHEN STUDENTS BUILD TOGETHER"
            </p>
          </div>

        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 md:mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          <FaLayerGroup className="inline mr-2 md:mr-3" /> Technical Toolkit
        </h2>

        <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto mb-6 md:mb-8"></div>

        <p className="text-center text-gray-300 text-sm md:text-base lg:text-lg mb-8 md:mb-12">
          Technologies and Tools I Use to Bring Ideas to Life
        </p>

        {/* Toolkit Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => moveToolkit(-1)}
            className="toolkit-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black border border-purple-600 text-white w-10 h-10 md:w-14 md:h-14 rounded-full hover:shadow-[0_0_22px_#665cff] hover:scale-110 transition-all duration-300 flex items-center justify-center text-lg md:text-2xl"
            aria-label="Previous toolkit"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={() => moveToolkit(1)}
            className="toolkit-next absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black border border-purple-600 text-white w-10 h-10 md:w-14 md:h-14 rounded-full hover:shadow-[0_0_22px_#665cff] hover:scale-110 transition-all duration-300 flex items-center justify-center text-lg md:text-2xl"
            aria-label="Next toolkit"
          >
            <FaArrowRight />
          </button>

          {/* Toolkit Track */}
          <div 
            className="overflow-hidden cursor-grab active:cursor-grabbing"
            onTouchStart={handleToolkitTouchStart}
            onTouchEnd={handleToolkitTouchEnd}
          >
            <div 
              className="flex transition-transform duration-500 ease-in-out gap-4 md:gap-7"
              style={{ transform: `translateX(-${toolkitIndex * (toolkitCardWidth + getToolkitGap())}px)` }}
            >
              {toolkitData.map((toolkit, index) => (
                <div
                  key={index}
                  className={`flex-shrink-0 p-4 md:p-5 lg:p-7 bg-[#070c15] border border-[#263449] rounded-2xl transition-all duration-400 ${index === toolkitIndex + 1 ? 'border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.45),0_15px_35px_rgba(168,85,247,0.15)]' : ''}`}
                  style={{ width: `${toolkitCardWidth}px`, minHeight: '280px md:min-h-305px' }}
                >
                  <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                    <span className={`text-2xl md:text-3xl ${toolkit.titleColor}`}>
                      {toolkit.icon}
                    </span>
                    <h3 className={`text-lg md:text-xl lg:text-2xl leading-snug ${toolkit.titleColor}`}>
                      {toolkit.title}
                    </h3>
                  </div>
                  <ul className="space-y-1">
                    {toolkit.skills.map((skill, skillIndex) => (
                      <li key={skillIndex} className="text-sm md:text-base lg:text-lg text-[#dce2ec] leading-relaxed pl-3 relative">
                        <span className="absolute left-0 text-[#dce2ec]">•</span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-4 md:mt-6 gap-2 md:gap-3">
            {isMounted && Array.from({ length: getToolkitMax() + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToToolkit(index)}
                className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${index === toolkitIndex ? 'bg-purple-500 shadow-[0_0_12px_#a855f7] scale-125' : 'bg-[#606776]'}`}
                aria-label={`Go to toolkit ${index + 1}`}
              />
            ))}
          </div>

          {/* Swipe Hint */}
          <div className="w-fit mx-auto mt-3 md:mt-5 px-4 md:px-6 py-1.5 md:py-2 border border-[#25334c] rounded-full text-[#aeb8ca] text-xs md:text-sm">
            👆 Swipe or use arrows to explore
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          <FaProjectDiagram className="inline mr-2 md:mr-3" /> Projects
        </h2>

        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => moveProjects(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-purple-600 hover:bg-purple-700 text-white p-2 md:p-3 rounded-full transition-colors duration-200 block"
            aria-label="Previous project"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={() => moveProjects(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-purple-600 hover:bg-purple-700 text-white p-2 md:p-3 rounded-full transition-colors duration-200 block"
            aria-label="Next project"
          >
            <FaArrowRight />
          </button>

          {/* Projects Track */}
          <div 
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div 
              id="projectsTrack"
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${projectIndex * (cardWidth + getProjectGap())}px)` }}
            >
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className={`project-card flex-shrink-0 p-4 md:p-6 bg-gray-900 rounded-2xl border border-gray-800 hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20 mx-2 md:mx-3 ${index === projectIndex + 1 ? 'active' : ''}`}
                  style={{ width: `${cardWidth}px` }}
                >
                  <div className="text-3xl md:text-4xl mb-3 md:mb-4">{project.icon}</div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-400">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-6 md:mt-8 gap-2">
            {isMounted && projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToProject(index)}
                className={`project-dot w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-colors duration-200 ${index === projectIndex ? 'bg-purple-500 active' : 'bg-gray-600'}`}
                aria-label={`Go to project ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
          <FaEnvelope className="inline mr-2 md:mr-3" /> LET'S COLLABORATE
        </h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Contact Info Box */}
          <div className="rounded-2xl md:rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6 lg:p-8 backdrop-blur-md">
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              <FaBriefcase className="inline mr-2" /> DIRECT CONTACT
            </h3>
            <div className="flex flex-col gap-4 md:gap-6">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 md:gap-3 text-sm md:text-base lg:text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaEnvelope className="text-xl md:text-2xl" />
                {personalInfo.email}
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-2 md:gap-3 text-sm md:text-base lg:text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaPhoneAlt className="text-xl md:text-2xl" />
                {personalInfo.phone}
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 md:gap-3 text-sm md:text-base lg:text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaGithub className="text-xl md:text-2xl" />
                GitHub
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 md:gap-3 text-sm md:text-base lg:text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaLinkedin className="text-xl md:text-2xl" />
                LinkedIn
              </a>

              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 md:gap-3 text-sm md:text-base lg:text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaInstagram className="text-xl md:text-2xl" />
                Instagram
              </a>
            </div>
          </div>

          {/* Contact Form Box */}
          <div className="rounded-2xl md:rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6 lg:p-8 backdrop-blur-md">
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-center bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
              Send Me a Message
            </h3>
            <form
              className="space-y-4 md:space-y-5"
              onSubmit={sendEmail}
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                required
                className="w-full p-3 md:p-4 rounded-2xl bg-black/30 border border-white/10 outline-none focus:border-white/30 text-white placeholder-gray-400 text-sm md:text-base"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                required
                className="w-full p-3 md:p-4 rounded-2xl bg-black/30 border border-white/10 outline-none focus:border-white/30 text-white placeholder-gray-400 text-sm md:text-base"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={isMounted && window.innerWidth <= 768 ? 5 : 6}
                placeholder="Your Message"
                required
                className="w-full p-3 md:p-4 rounded-2xl bg-black/30 border border-white/10 outline-none focus:border-white/30 text-white placeholder-gray-400 resize-none text-sm md:text-base"
              />

              {formStatus && (
                <div className={`p-2.5 md:p-3 rounded-xl text-xs md:text-sm font-medium ${
                  formStatus.includes('successfully')
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                    : 'bg-red-500/20 text-red-300 border border-red-500/30'
                }`}>
                  {formStatus}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 md:py-4 rounded-2xl font-semibold transition duration-300 bg-white text-black hover:scale-[1.01] text-sm md:text-base"
              >
                Send Message
              </button>
            </form>
          </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 md:py-8 text-center text-gray-400">
        <p className="text-sm md:text-base">© 2026 Bezawada Priyavardhan | Artificial Intelligence & Data Science Student</p>
        <p className="text-xs md:text-sm mt-2 text-gray-500">
          Built with Next.js, React, and Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
