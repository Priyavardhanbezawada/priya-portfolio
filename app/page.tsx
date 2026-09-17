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
    const visibleCards = !isMounted ? 3 : window.innerWidth <= 700 ? 1 : window.innerWidth <= 1100 ? 2 : 3;
    const maxIndex = projects.length - visibleCards;
    
    setProjectIndex(prev => {
      const newIndex = prev + direction;
      return Math.max(0, Math.min(newIndex, maxIndex));
    });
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
      if (!isMounted) return;
      if (window.innerWidth <= 700) {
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
    if (!isMounted) return 4;
    if (window.innerWidth <= 700) return 1;
    if (window.innerWidth <= 1150) return 2;
    return 4;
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
      if (!isMounted) return;
      if (window.innerWidth <= 700) {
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
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text Content - Left Side */}
          <div className="text-center md:text-left flex-1">
            <p className="text-2xl md:text-3xl text-gray-300 mb-2">
              {personalInfo.greeting}
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="text-white">BEZAWADA</span>
              <br />
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                PRIYAVARDHAN
              </span>
            </h1>

            <p className="text-gray-300 text-lg max-w-3xl mb-6">
              {personalInfo.role}
            </p>

            <p className="text-gray-400 text-base max-w-2xl mb-8">
              {personalInfo.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8">
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-white text-black rounded-xl flex items-center gap-2 hover:bg-gray-200 transition-colors duration-200 transform hover:scale-105 justify-center"
              >
                <FaDownload />
                View Resume
              </a>

              <a
                href={personalInfo.resume}
                download="priya_vardhan_resume.pdf"
                className="px-6 py-3 border border-white rounded-xl flex items-center gap-2 hover:bg-white hover:text-black transition-colors duration-200 transform hover:scale-105 justify-center"
              >
                <FaDownload />
                Download Resume
              </a>

              <a
                href="#projects"
                className="px-6 py-3 border border-white rounded-xl flex items-center gap-2 hover:bg-white hover:text-black transition-colors duration-200 transform hover:scale-105 justify-center"
              >
                <FaProject />
                Projects
              </a>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-4 justify-center md:justify-start mb-8">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-2xl text-gray-400 hover:text-blue-500 transition-colors"
              >
                <FaLinkedin />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="text-2xl text-gray-400 hover:text-white transition-colors"
              >
                <FaGithub />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-2xl text-gray-400 hover:text-purple-400 transition-colors"
              >
                <FaEnvelope />
              </a>
              <a
                href={`https://wa.me/${personalInfo.phone.replace('+', '')}`}
                target="_blank"
                rel="noreferrer"
                className="text-2xl text-gray-400 hover:text-green-500 transition-colors"
              >
                <FaPhoneAlt />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {personalInfo.stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-purple-400">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Image - Right Side */}
          <div className="flex-shrink-0 relative">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 transition-all duration-300 transform hover:scale-105">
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
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-purple-600/30 backdrop-blur-sm px-5 py-2 rounded-full border border-purple-500/50 shadow-lg">
              <p className="text-sm font-bold text-purple-200 whitespace-nowrap tracking-wide">
                priya vardhan
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* About */}
      <PersonalProfile />

      {/* Education */}
      <section id="education" className="relative overflow-hidden bg-[#0a0f1a] px-4 py-20 sm:px-6 lg:px-10">
        
        {/* Background Effects */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[120px]" />
        <div className="pointer-events-none absolute right-10 bottom-10 h-64 w-64 rounded-full bg-blue-500/8 blur-[100px]" />

        <div className="relative mx-auto max-w-[1400px]">

          {/* Header */}
          <div className="mb-12 text-center">
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-3">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <p className="text-xl text-purple-300 font-semibold tracking-widest uppercase">
              Building a Better Tomorrow
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">

            {/* Left: Books & Graduation Cap */}
            <div className="flex flex-col items-center justify-center space-y-4">
              {/* Graduation Cap */}
              <div className="text-6xl md:text-7xl">🎓</div>
              
              {/* Books Stack */}
              <div className="flex flex-col gap-1">
                <div className="w-32 bg-gradient-to-r from-purple-600 to-purple-800 rounded-md px-3 py-2 text-sm text-white font-bold text-center shadow-lg transform -rotate-2">
                  AI
                </div>
                <div className="w-32 bg-gradient-to-r from-blue-600 to-blue-800 rounded-md px-3 py-2 text-sm text-white font-bold text-center shadow-lg transform rotate-1 ml-2">
                  DATA SCIENCE
                </div>
                <div className="w-32 bg-gradient-to-r from-pink-600 to-pink-800 rounded-md px-3 py-2 text-sm text-white font-bold text-center shadow-lg transform -rotate-1 ml-1">
                  INNOVATION
                </div>
              </div>
            </div>

            {/* Center: Education Card */}
            <div className="relative">
              <div className="bg-gray-900/60 backdrop-blur-md rounded-3xl border-2 border-purple-500/50 p-8 shadow-2xl shadow-purple-500/20">
                
                {/* Inner Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 pointer-events-none" />

                <div className="relative z-10">
                  {/* Degree */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-500/20 border border-purple-500/40">
                      <FaGraduationCap className="text-2xl text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        B.Tech in Artificial Intelligence & Data Science
                      </h3>
                    </div>
                  </div>

                  {/* Institution */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500/20 border border-blue-500/40">
                      <FaGlobe className="text-xl text-blue-400" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-blue-300">
                        Siddhartha Academy of Higher Education
                      </p>
                    </div>
                  </div>

                  {/* Years */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500/20 border border-pink-500/40">
                      <span className="text-xl text-pink-400">📅</span>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-pink-300">
                        2023 - 2027
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                    <p className="text-gray-300 leading-relaxed">
                      I am currently pursuing a Bachelor of Technology in Artificial Intelligence and Data Science. Building a strong foundation in AI, data analytics, and innovative technologies to solve real-world problems.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Circuit Head & Keywords */}
            <div className="flex flex-col items-center justify-center space-y-6">
              {/* Circuit Head */}
              <div className="relative">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm">
                  <div className="text-6xl md:text-7xl">🧠</div>
                </div>
                {/* Circuit Lines */}
                <div className="absolute -top-2 -right-2 w-8 h-8 border-2 border-purple-400 rounded-full bg-purple-500/20" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-2 border-blue-400 rounded-full bg-blue-500/20" />
                <div className="absolute top-1/2 -right-4 w-4 h-4 border-2 border-pink-400 rounded-full bg-pink-500/20" />
              </div>

              {/* Keywords */}
              <div className="space-y-2 text-center">
                <div className="text-2xl font-bold text-purple-400 tracking-wider">LEARN</div>
                <div className="text-2xl font-bold text-blue-400 tracking-wider">BUILD</div>
                <div className="text-2xl font-bold text-pink-400 tracking-wider">GROW</div>
                <div className="text-2xl font-bold text-cyan-400 tracking-wider">CREATE</div>
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="mt-12 text-center">
            <p className="text-lg text-purple-300 font-semibold tracking-widest uppercase">
              Knowledge Today | Innovation Tomorrow
            </p>
          </div>

        </div>
      </section>

      {/* Experience */}
      <ExperienceHighlights />

      {/* Leadership */}
      <section id="leadership" className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden py-20">
        
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Mountain silhouette */}
          <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-slate-800 to-transparent opacity-50" />
          
          {/* Glowing orbs */}
          <div className="absolute top-20 left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-40 right-20 w-80 h-80 bg-blue-500/15 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4">
              Leadership
            </h2>
            <p className="text-xl text-purple-300 font-semibold tracking-widest uppercase">
              PEOPLE · INITIATIVES · IMPACT
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Sidebar */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-start space-y-8">
              <div className="text-center lg:text-left">
                <p className="text-2xl font-bold text-purple-400 tracking-wider mb-2">
                  Lead
                </p>
                <p className="text-2xl font-bold text-blue-400 tracking-wider mb-2">
                  Build
                </p>
                <p className="text-2xl font-bold text-pink-400 tracking-wider mb-2">
                  Empower
                </p>
                <p className="text-2xl font-bold text-cyan-400 tracking-wider">
                  Together
                </p>
              </div>
              
              <div className="text-center lg:text-left mt-8">
                <p className="text-lg font-semibold text-purple-300 tracking-widest uppercase">
                  LEARN
                </p>
                <p className="text-lg font-semibold text-blue-300 tracking-widest uppercase">
                  BUILD
                </p>
                <p className="text-lg font-semibold text-pink-300 tracking-widest uppercase">
                  LEAD
                </p>
                <p className="text-lg font-semibold text-cyan-300 tracking-widest uppercase">
                  CREATE IMPACT
                </p>
              </div>
            </div>

            {/* Center Card */}
            <div className="lg:col-span-6">
              <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-3xl border-2 border-purple-500/50 p-8 shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-500">
                
                {/* Glowing border effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 pointer-events-none" />
                <div className="absolute inset-0 rounded-3xl border border-purple-400/30 pointer-events-none" />
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 flex items-center justify-center rounded-full bg-purple-500/20 border-2 border-purple-400">
                        <FaUsers className="text-3xl text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                          AWS Student Builder Campus Leader
                        </h3>
                        <p className="text-purple-300 font-semibold">
                          2026 · AWS Builder Center
                        </p>
                      </div>
                    </div>
                    
                    {/* AWS Logo placeholder */}
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">AWS</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-3 mb-6">
                    <span className="px-4 py-2 bg-gray-800/80 border border-purple-400/50 rounded-full text-sm font-semibold text-white">
                      STUDENT LEADER
                    </span>
                    <span className="px-4 py-2 bg-gray-800/80 border border-blue-400/50 rounded-full text-sm font-semibold text-white">
                      COMMUNITY BUILDER
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed mb-6">
                    Leading student engagement for the AWS Builder Center on campus — driving promotional design and community outreach for AWS events, creating decks and graphics for announcements, and managing community logistics to keep the builder community informed and active.
                  </p>

                  {/* Key Responsibilities */}
                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-pink-500/20 border border-pink-400/50 flex-shrink-0">
                        <FaPalette className="text-xl text-pink-400" />
                      </div>
                      <p className="text-gray-300 leading-relaxed">
                        End-to-end design work — posters, banners, and event graphics reformatted for social platforms
                      </p>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-500/20 border border-blue-400/50 flex-shrink-0">
                        <FaFileAlt className="text-xl text-blue-400" />
                      </div>
                      <p className="text-gray-300 leading-relaxed">
                        Built and shipped multiple PowerPoint decks for AWS Builder Center announcements
                      </p>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-purple-500/20 border border-purple-400/50 flex-shrink-0">
                        <FaUsers className="text-xl text-purple-400" />
                      </div>
                      <p className="text-gray-300 leading-relaxed">
                        Managed community data — cleaning and structuring builder alias records for onboarding
                      </p>
                    </div>
                  </div>

                  {/* Action Icons */}
                  <div className="flex justify-around pt-6 border-t border-gray-700/50">
                    <div className="text-center">
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-cyan-500/20 border border-cyan-400/50 mb-2 mx-auto">
                        <FaRocket className="text-xl text-cyan-400" />
                      </div>
                      <p className="text-sm font-semibold text-cyan-300">INITIATE</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-500/20 border border-purple-400/50 mb-2 mx-auto">
                        <FaUsers className="text-xl text-purple-400" />
                      </div>
                      <p className="text-sm font-semibold text-purple-300">COLLABORATE</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-500/20 border border-blue-400/50 mb-2 mx-auto">
                        <FaChartLine className="text-xl text-blue-400" />
                      </div>
                      <p className="text-sm font-semibold text-blue-300">DRIVE IMPACT</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-end space-y-8">
              <div className="text-center lg:text-right">
                <p className="text-2xl font-bold text-purple-400 tracking-wider mb-2">
                  STUDENTS
                </p>
                <p className="text-2xl font-bold text-blue-400 tracking-wider mb-2">
                  IDEAS
                </p>
                <p className="text-2xl font-bold text-pink-400 tracking-wider mb-2">
                  COMMUNITY
                </p>
                <p className="text-2xl font-bold text-cyan-400 tracking-wider">
                  A BRIGHTER TOMORROW
                </p>
              </div>
              
              {/* Books Stack */}
              <div className="flex flex-col gap-1 mt-8">
                <div className="w-36 bg-gradient-to-r from-purple-600 to-purple-800 rounded-md px-4 py-3 text-sm text-white font-bold text-center shadow-lg transform -rotate-2 border border-purple-400/30">
                  COMMUNITY
                </div>
                <div className="w-36 bg-gradient-to-r from-blue-600 to-blue-800 rounded-md px-4 py-3 text-sm text-white font-bold text-center shadow-lg transform rotate-1 ml-2 border border-blue-400/30">
                  INNOVATION
                </div>
                <div className="w-36 bg-gradient-to-r from-pink-600 to-pink-800 rounded-md px-4 py-3 text-sm text-white font-bold text-center shadow-lg transform -rotate-1 ml-1 border border-pink-400/30">
                  LEADERSHIP
                </div>
                <div className="w-36 bg-gradient-to-r from-cyan-600 to-cyan-800 rounded-md px-4 py-3 text-sm text-white font-bold text-center shadow-lg transform rotate-2 ml-3 border border-cyan-400/30">
                  OPPORTUNITY
                </div>
              </div>
            </div>

          </div>

          {/* Footer Quote */}
          <div className="mt-16 text-center">
            <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              "GREATER THINGS HAPPEN WHEN STUDENTS BUILD TOGETHER"
            </p>
          </div>

        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          <FaLayerGroup className="inline mr-3" /> Technical Toolkit
        </h2>

        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto mb-8"></div>

        <p className="text-center text-gray-300 text-lg mb-12">
          Technologies and Tools I Use to Bring Ideas to Life
        </p>

        {/* Toolkit Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => moveToolkit(-1)}
            className="toolkit-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black border border-purple-600 text-white w-14 h-14 rounded-full hover:shadow-[0_0_22px_#665cff] hover:scale-110 transition-all duration-300 flex items-center justify-center text-2xl"
            aria-label="Previous toolkit"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={() => moveToolkit(1)}
            className="toolkit-next absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black border border-purple-600 text-white w-14 h-14 rounded-full hover:shadow-[0_0_22px_#665cff] hover:scale-110 transition-all duration-300 flex items-center justify-center text-2xl"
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
              className="flex transition-transform duration-500 ease-in-out gap-7"
              style={{ transform: `translateX(-${toolkitIndex * (toolkitCardWidth + 28)}px)` }}
            >
              {toolkitData.map((toolkit, index) => (
                <div
                  key={index}
                  className={`flex-shrink-0 p-7 bg-[#070c15] border border-[#263449] rounded-2xl transition-all duration-400 ${index === toolkitIndex + 1 ? 'border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.45),0_15px_35px_rgba(168,85,247,0.15)]' : ''}`}
                  style={{ width: `${toolkitCardWidth}px`, minHeight: '305px' }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-3xl ${toolkit.titleColor}`}>
                      {toolkit.icon}
                    </span>
                    <h3 className={`text-2xl leading-snug ${toolkit.titleColor}`}>
                      {toolkit.title}
                    </h3>
                  </div>
                  <ul className="space-y-1">
                    {toolkit.skills.map((skill, skillIndex) => (
                      <li key={skillIndex} className="text-lg text-[#dce2ec] leading-relaxed pl-3 relative">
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
          <div className="flex justify-center mt-6 gap-3">
            {isMounted && Array.from({ length: getToolkitMax() + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToToolkit(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === toolkitIndex ? 'bg-purple-500 shadow-[0_0_12px_#a855f7] scale-125' : 'bg-[#606776]'}`}
                aria-label={`Go to toolkit ${index + 1}`}
              />
            ))}
          </div>

          {/* Swipe Hint */}
          <div className="w-fit mx-auto mt-5 px-6 py-2 border border-[#25334c] rounded-full text-[#aeb8ca] text-sm">
            👆 Swipe or use arrows to explore
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          <FaProjectDiagram className="inline mr-3" /> Projects
        </h2>

        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => moveProjects(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-full transition-colors duration-200 hidden md:block"
            aria-label="Previous project"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={() => moveProjects(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-full transition-colors duration-200 hidden md:block"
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
              style={{ transform: `translateX(-${projectIndex * (cardWidth + 12)}px)` }}
            >
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className={`project-card flex-shrink-0 p-6 bg-gray-900 rounded-2xl border border-gray-800 hover:border-purple-500 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20 mx-3 ${index === projectIndex + 1 ? 'active' : ''}`}
                  style={{ width: `${cardWidth}px` }}
                >
                  <div className="text-4xl mb-4">{project.icon}</div>
                  <h3 className="text-xl font-bold mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-400">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 gap-2">
            {isMounted && projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToProject(index)}
                className={`project-dot w-3 h-3 rounded-full transition-colors duration-200 ${index === projectIndex ? 'bg-purple-500 active' : 'bg-gray-600'}`}
                aria-label={`Go to project ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
          <FaEnvelope className="inline mr-3" /> LET'S COLLABORATE
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info Box */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
            <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              <FaBriefcase className="inline mr-2" /> DIRECT CONTACT
            </h3>
            <div className="flex flex-col gap-6">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaEnvelope className="text-2xl" />
                {personalInfo.email}
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-3 text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaPhoneAlt className="text-2xl" />
                {personalInfo.phone}
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaGithub className="text-2xl" />
                GitHub
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaLinkedin className="text-2xl" />
                LinkedIn
              </a>

              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-lg hover:text-purple-400 transition-colors duration-200"
              >
                <FaInstagram className="text-2xl" />
                Instagram
              </a>
            </div>
          </div>

          {/* Contact Form Box */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
            <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
              Send Me a Message
            </h3>
            <form
              className="space-y-5"
              onSubmit={sendEmail}
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                required
                className="w-full p-4 rounded-2xl bg-black/30 border border-white/10 outline-none focus:border-white/30 text-white placeholder-gray-400"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                required
                className="w-full p-4 rounded-2xl bg-black/30 border border-white/10 outline-none focus:border-white/30 text-white placeholder-gray-400"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={6}
                placeholder="Your Message"
                required
                className="w-full p-4 rounded-2xl bg-black/30 border border-white/10 outline-none focus:border-white/30 text-white placeholder-gray-400 resize-none"
              />

              {formStatus && (
                <div className={`p-3 rounded-xl text-sm font-medium ${
                  formStatus.includes('successfully')
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                    : 'bg-red-500/20 text-red-300 border border-red-500/30'
                }`}>
                  {formStatus}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 rounded-2xl font-semibold transition duration-300 bg-white text-black hover:scale-[1.01]"
              >
                Send Message
              </button>
            </form>
          </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-400">
        <p>© 2026 Bezawada Priyavardhan | Artificial Intelligence & Data Science Student</p>
        <p className="text-sm mt-2 text-gray-500">
          Built with Next.js, React, and Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
