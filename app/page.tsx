"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaEnvelope, FaReact, FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaCode, FaTimes, FaGitAlt, FaFilePdf } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiFigma, SiPostgresql, SiDocker, SiGraphql, SiRedux, SiPrisma, SiMongodb, SiLaravel, SiPython, SiDart, SiPhp, SiMysql, SiFirebase, SiPostman, SiBootstrap, SiFlutter, SiGo } from "react-icons/si";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

export default function Home() {
  // Data for Projects
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Full Stack",
      frameworks: ["Next.js", "Tailwind", "PostgreSQL"],
      image: "https://placehold.co/600x400/8b5cf6/ffffff?text=E-Commerce",
      github: "https://github.com",
    },
    {
      title: "Portfolio Website",
      category: "Frontend",
      frameworks: ["React", "Framer Motion", "Tailwind"],
      image: "https://placehold.co/600x400/d946ef/ffffff?text=Portfolio",
      github: "https://github.com",
    },
    {
      title: "Task Management App",
      category: "Productivity",
      frameworks: ["Vue.js", "Firebase"],
      image: "https://placehold.co/600x400/a78bfa/ffffff?text=Task+App",
      github: "https://github.com",
    },
  ];

  // Data for Skills
  const skills = [
    { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
    { name: "React", icon: <FaReact className="text-cyan-400" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-300" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "Git", icon: <FaGitAlt className="text-red-400" /> },
    { name: "Go", icon: <SiGo className="text-cyan-500" /> },
    { name: "Flutter", icon: <SiFlutter className="text-blue-400" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-indigo-400" /> },
    { name: "Figma", icon: <SiFigma className="text-pink-300" /> },
    { name: "REST APIs", icon: <FaCode className="text-fuchsia-300" /> },
    { name: "Laravel", icon: <SiLaravel className="text-red-500" /> },
    { name: "Python", icon: <SiPython className="text-yellow-300" /> },
    { name: "Dart", icon: <SiDart className="text-sky-400" /> },
    { name: "PHP", icon: <SiPhp className="text-violet-600" /> },
    { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },
    { name: "Firebase", icon: <SiFirebase className="text-yellow-400" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
    { name: "GitHub", icon: <FaGithub className="text-white" /> },
    { name: "Bootstrap", icon: <SiBootstrap className="text-purple-400" /> },
  ];

  // Data for Organizations
  const organizations = [
    {
      name: "Himpunan Mahasiswa Teknologi Informasi",
      role: "Divisi Sarana & Sosial",
      period: "2024 - 2026",
      image: "/matif.jpg",
    },
    {
      name: "Himpunan Mahasiswa Teknologi Informasi",
      role: "Kaderisasi - Divisi Kompetensi",
      period: "2024 - 2025",
      image: "/matif.jpg",
    },
    {
      name: "Del Data Science Club",
      role: "Member",
      period: "2024 - 2025",
      image: "/del.png",
    },
  ];

  // Data for Certificates
  const certificates = [
    { title: "Share Data Through the Art of Visualization", issuer: "Coursera", date: "2025", image: "/data analisi.pdf" },
    { title: "Google AI Essentials", issuer: "Coursera", date: "2025", image: "/Google AI Essentials.pdf" },
    { title: "Kaderisasi", issuer: "Himpunan Mahasiswa Teknologi Informasi", date: "2024", image: "/kader2024.pdf" },
    { title: "Kaderisasi", issuer: "Himpunan Mahasiswa Teknologi Informasi", date: "2025", image: "/kader2025.png" },
  ];

  const [selectedCert, setSelectedCert] = useState<any>(null);
  const [selectedOrg, setSelectedOrg] = useState<any>(null);

  // Data for Education
  const education = [
    {
      school: "Institut Teknologi Del",
      degree: "Diploma, Technology Information",
      year: "2023 - Present",
      // description: "Focusing on Software Engineering and Artificial Intelligence.",
    },
    {
      school: "SMA Negeri 1 Batang Kuis",
      degree: "Senior High School",
      year: "2020 - 2023",
      // description: "Graduated with honors.",
    },
  ];

  return (
    <div className="bg-slate-950 min-h-screen text-white selection:bg-fuchsia-500 selection:text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section - Circle Version with Enhanced Effects */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Elegant gradient background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            className="absolute left-1/2 top-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: "radial-gradient(circle at 60% 40%, #a21caf55 0%, #7c3aed33 60%, #0f172a00 100%)",
              filter: "blur(80px)",
            }}
            initial={{ scale: 0.95, opacity: 0.7 }}
            animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          />
          {/* Parallax blobs */}
          <motion.div
            className="absolute left-1/4 top-1/3 w-[400px] h-[400px] rounded-full"
            style={{
              background: "radial-gradient(circle at 30% 70%, #f472b633 0%, #a21caf22 80%, #0f172a00 100%)",
              filter: "blur(60px)",
            }}
            initial={{ x: 0, y: 0, opacity: 0.5 }}
            animate={{ x: [0, 30, -30, 0], y: [0, 20, -20, 0], opacity: [0.5, 0.7, 0.5] }}
            transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-1/4 bottom-1/4 w-[350px] h-[350px] rounded-full"
            style={{
              background: "radial-gradient(circle at 70% 60%, #818cf833 0%, #f472b633 80%, #0f172a00 100%)",
              filter: "blur(60px)",
            }}
            initial={{ x: 0, y: 0, opacity: 0.5 }}
            animate={{ x: [0, -25, 25, 0], y: [0, -15, 15, 0], opacity: [0.5, 0.8, 0.5] }}
            transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-16">
            {/* Left - Text */}
            <motion.div 
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="flex-1 text-center md:text-left"
            >
              <div className="inline-block px-5 py-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/5 backdrop-blur-md mb-6">
                <span className="text-fuchsia-300 font-medium tracking-widest uppercase text-sm">
                  Hello, I'm Roy S Sigalingging
                </span>
              </div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-5 leading-tight tracking-tight"
              >
                <div className="flex items-center justify-center md:justify-start w-full">
                  <motion.span
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="font-serif text-5xl sm:text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-fuchsia-400 via-purple-400 to-violet-500 bg-clip-text text-transparent drop-shadow-[0_2px_16px_rgba(139,92,246,0.18)] relative"
                    style={{ letterSpacing: "0.08em" }}
                  >
                    Website Developer
                    {/* Elegant animated underline */}
                    <motion.div
                      className="absolute left-1/2 -bottom-3 -translate-x-1/2 w-2/3 h-2 pointer-events-none"
                      initial={{ opacity: 0.5, scaleX: 0.8 }}
                      animate={{ opacity: [0.5, 0.8, 0.5], scaleX: [0.8, 1, 0.8] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      style={{ background: "linear-gradient(90deg, #a21caf 0%, #818cf8 100%)", borderRadius: "9999px", filter: "blur(2px)" }}
                    />
                  </motion.span>
                </div>
              </motion.h1>

              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="text-lg md:text-xl text-gray-300 font-light mb-10 italic border-l-4 border-fuchsia-500/60 pl-5"
              >
                "Bikin yang susah jadi gampang, yang jelek jadi cakep, satu commit satu senyum"
              </motion.h3>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="flex flex-wrap gap-5 justify-center md:justify-start"
              >
                <a href="#project" className="group relative px-8 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold overflow-hidden shadow-lg shadow-purple-500/30 hover:shadow-purple-600/50 transition-all duration-300 hover:scale-105">
                  <span className="relative z-10">View Work</span>
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </a>
                <a href="#contact" className="group relative px-8 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold overflow-hidden shadow-lg shadow-purple-500/30 hover:shadow-purple-600/50 transition-all duration-300 hover:scale-105">
                  Contact Me
                </a>
                <a
                  href="/RoyS_Sigalingging_CV.pdf"
                  download
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-fuchsia-500/30 transition-all duration-300 border-2 border-fuchsia-400/30"
                >
                  <FaFilePdf className="text-red-400 text-xl" />
                  Download CV
                </a>
              </motion.div>
            </motion.div>

            {/* Right - Profile with glassmorphism & orbiting icons */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "backOut" }}
              whileHover={{ scale: 1.06, rotate: 2 }}
              className="relative flex justify-center md:justify-end"
            >
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px]">
                {/* Neon ring */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    boxShadow: "0 0 80px 20px #a21caf55, 0 0 120px 40px #818cf855",
                    border: "2px solid #a21caf33",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                />
                {/* Orbiting icons */}
                <motion.div
                  className="absolute left-1/2 top-1/2"
                  style={{ pointerEvents: "none" }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "80px", top: "-60px" }}>
                    <FaReact className="text-cyan-400 text-2xl opacity-80" />
                  </div>
                  <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "-80px", top: "60px" }}>
                    <FaNodeJs className="text-green-500 text-xl opacity-80" />
                  </div>
                  <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "60px", top: "80px" }}>
                    <FaGithub className="text-white text-xl opacity-80" />
                  </div>
                  <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "-60px", top: "-80px" }}>
                    <SiTailwindcss className="text-cyan-300 text-xl opacity-80" />
                  </div>
                </motion.div>
                {/* Glassmorphism profile */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl shadow-fuchsia-600/30 backdrop-blur-md bg-white/5">
                  <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-600/30 via-transparent to-violet-600/20 pointer-events-none" />
                  <Image
                    src="/oyi.jpg"
                    alt="Roy S Sigalingging"
                    fill
                    className="object-cover scale-110 transition-transform duration-700 hover:scale-100"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT ME - CLEAN & ELEGANT VERSION ==================== */}
<section id="about" className="relative py-20 md:py-32 bg-slate-950 overflow-hidden">
  {/* Subtle background gradient */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-950/10 via-transparent to-violet-950/10" />
  </div>

  <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold text-center mb-16"
    >
      About <span className="bg-gradient-to-r from-fuchsia-400 to-violet-400 bg-clip-text text-transparent">Me</span>
    </motion.h2>

    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center lg:items-start">
      {/* Foto - Bagian kiri, ukuran terkendali, posisi jelas */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative w-full max-w-[380px] lg:max-w-[420px] flex-shrink-0"
      >
        <div className="relative rounded-2xl overflow-hidden border border-white/8 shadow-2xl shadow-black/40 bg-slate-900">
          {/* Soft inner gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none z-10" />

          <Image
            src="/oyi.jpg"
            alt="Roy S Sigalingging"
            width={420}
            height={520}
            className="w-full h-auto object-cover transition-transform duration-1000 hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 420px"
            priority
            quality={82}
          />
        </div>

        {/* Very subtle floating glow (tidak mengganggu) */}
        <motion.div
          className="absolute -inset-8 bg-fuchsia-600/10 rounded-full blur-3xl -z-10"
          animate={{ scale: [1, 1.04, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Konten teks + skills - Bagian kanan, alur baca jelas */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        className="flex-1 space-y-10"
      >
        {/* Intro text */}
        <div className="space-y-5 text-lg md:text-xl text-gray-200 leading-relaxed">
          <h3 className="text-2xl md:text-3xl font-semibold text-white">
            Hello, I'm Roy S Sigalingging
          </h3>

          <p>
            Web developer yang suka membangun aplikasi yang <span className="text-fuchsia-300 font-medium">cepat</span>,{" "}
            <span className="text-purple-300 font-medium">bersih</span>, dan <span className="text-violet-300 font-medium">menyenangkan</span> digunakan.
          </p>

          <p className="text-gray-300">
            Saat ini fokus pada stack modern: Next.js (App Router), Tailwind, TypeScript, Prisma/Drizzle, dan shadcn/ui.
            Suka menulis kode yang mudah dibaca, mudah di-maintain, dan memberikan pengalaman terbaik bagi user.
          </p>
        </div>

        {/* Skills - Grid yang rapi, hover sederhana tapi elegan, 3 baris */}
        <div className="space-y-5">
          <h4 className="text-xl font-medium text-fuchsia-300">Skills</h4>

          <div className="grid grid-cols-8 gap-3 sm:gap-4">
            {skills.slice(0, 8).map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 + 0.4, duration: 0.5 }}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 400, damping: 15 } }}
                className="group flex flex-col items-center gap-2 p-3 rounded-lg bg-slate-900/40 border border-white/5 hover:border-fuchsia-500/30 hover:bg-slate-800/50 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl transition-transform duration-300 group-hover:scale-110">
                  {skill.icon}
                </div>
                <span className="text-xs text-gray-400 group-hover:text-fuchsia-300 text-center transition-colors">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="grid grid-cols-8 gap-3 sm:gap-4 mt-2">
            {skills.slice(8, 16).map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 + 0.4, duration: 0.5 }}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 400, damping: 15 } }}
                className="group flex flex-col items-center gap-2 p-3 rounded-lg bg-slate-900/40 border border-white/5 hover:border-fuchsia-500/30 hover:bg-slate-800/50 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl transition-transform duration-300 group-hover:scale-110">
                  {skill.icon}
                </div>
                <span className="text-xs text-gray-400 group-hover:text-fuchsia-300 text-center transition-colors">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="grid grid-cols-8 gap-3 sm:gap-4 mt-2">
            {skills.slice(16, 24).map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 + 0.4, duration: 0.5 }}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 400, damping: 15 } }}
                className="group flex flex-col items-center gap-2 p-3 rounded-lg bg-slate-900/40 border border-white/5 hover:border-fuchsia-500/30 hover:bg-slate-800/50 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl transition-transform duration-300 group-hover:scale-110">
                  {skill.icon}
                </div>
                <span className="text-xs text-gray-400 group-hover:text-fuchsia-300 text-center transition-colors">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Download CV Button moved to Hero Section */}
      </motion.div>
    </div>
  </div>
</section>

      {/* Projects Section */}
      <section id="project" className="py-20 relative bg-gradient-to-br from-slate-900 via-slate-950 to-fuchsia-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-center mb-16"
          >
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-violet-500">Projects</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-slate-900/50 rounded-xl overflow-hidden border border-white/5 hover:border-fuchsia-500/50 transition-all group hover:shadow-xl hover:shadow-fuchsia-500/10"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="bg-white text-slate-900 p-3 rounded-full hover:bg-fuchsia-500 hover:text-white transition-colors shadow-lg">
                      <FaCode size={24} />
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-fuchsia-400 uppercase tracking-wider">{project.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-fuchsia-300 transition-colors">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.frameworks.map((tech, i) => (
                      <span key={i} className="px-3 py-1 text-xs rounded-full bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Organization Section - Grid cards with modal (compact, scalable) */}
      <section id="organisasi" className="py-20 bg-gradient-to-br from-violet-950/60 via-slate-950 to-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-center mb-12"
          >
            Organization <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-violet-500">Experience</span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {organizations.map((org, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="bg-slate-900/50 rounded-xl p-4 flex flex-col items-center text-center gap-3 border border-white/5 cursor-pointer hover:shadow-lg"
                role="button"
                tabIndex={0}
                onClick={() => setSelectedOrg(org)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedOrg(org); }}
              >
                <div className="relative w-[120px] h-[120px] md:w-[140px] md:h-[140px] rounded-lg overflow-hidden bg-slate-800 border border-fuchsia-500/10">
                  <Image src={org.image} alt={org.name} fill className="object-contain" />
                </div>
                <h3 className="text-lg font-bold">{org.name}</h3>
                <p className="text-sm text-fuchsia-300 font-medium">{org.role}</p>
                <span className="text-xs text-gray-400">{org.period}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Modal for organization detail */}
        {selectedOrg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="relative w-full max-w-2xl bg-slate-900 rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute top-3 right-3 z-50">
                <button onClick={() => setSelectedOrg(null)} className="px-3 py-2 rounded bg-white/10 hover:bg-white/20">Close</button>
              </div>

              <div className="p-6 flex flex-col md:flex-row gap-6 items-center">
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-md overflow-hidden bg-slate-800 border border-fuchsia-500/10">
                  <Image src={selectedOrg.image} alt={selectedOrg.name} fill className="object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{selectedOrg.name}</h3>
                  <p className="text-lg text-fuchsia-300 font-medium mb-2">{selectedOrg.role}</p>
                  <p className="text-sm text-gray-300 mb-4">{selectedOrg.period}</p>
                  <p className="text-sm text-gray-400">No additional description available.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Certificates & Education Section */}
      <section className="py-20 bg-gradient-to-br from-fuchsia-950/40 via-slate-950 to-violet-950/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Certificates */}
            <div>
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-3xl font-bold mb-8 flex items-center gap-3"
              >
                <span className="w-2 h-8 bg-gradient-to-b from-fuchsia-500 to-violet-500 rounded-full"></span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-violet-500">Certificates</span>
              </motion.h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {certificates.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="bg-slate-900/50 rounded-lg p-3 flex flex-col items-center text-center gap-2 border border-white/5 cursor-pointer hover:shadow-lg"
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedCert(cert)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedCert(cert); }}
                  >
                    <div className="relative w-full h-20 md:h-24 flex items-center justify-center bg-slate-800 rounded-md overflow-hidden border border-fuchsia-500/10">
                      {cert.image && cert.image.toLowerCase().endsWith('.pdf') ? (
                        <FaFilePdf className="text-red-400 text-3xl" />
                      ) : (
                        <Image src={cert.image} alt={cert.title} fill className="object-contain" />
                      )}
                    </div>
                    <h4 className="text-sm font-semibold truncate w-full">{cert.title}</h4>
                    <p className="text-xs text-fuchsia-300 truncate w-full">{cert.issuer} · {cert.date}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="md:pl-12">
              <motion.h3 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-3xl font-bold mb-8 flex items-center gap-3"
              >
                <span className="w-2 h-8 bg-gradient-to-b from-violet-500 to-fuchsia-500 rounded-full"></span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-violet-500">Education</span>
              </motion.h3>
              <div className="space-y-8 border-l-2 border-fuchsia-500/20 ml-3 pl-8 relative">
                {education.map((edu, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-slate-950 border-4 border-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.5)]"></span>
                    <h4 className="text-xl font-bold text-white">{edu.school}</h4>
                    <p className="text-fuchsia-400 font-medium">{edu.degree}</p>
                    <p className="text-gray-500 text-sm mb-2">{edu.year}</p>
                    {/* <p className="text-gray-400">{edu.description}</p> */}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative overflow-hidden bg-gradient-to-br from-slate-950 via-fuchsia-950/30 to-slate-900/80">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-fuchsia-900/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-8"
          >
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-violet-500">Touch</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300 mb-12"
          >
            I'm currently open to new opportunities and collaborations. Feel free to connect with me!
          </motion.p>

          <div className="flex flex-wrap justify-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.1, rotate: 5 }}
              href="https://instagram.com" 
              target="_blank"
              className="p-4 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full text-white shadow-lg shadow-purple-500/30"
            >
              <FaInstagram size={28} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, rotate: -5 }}
              href="https://wa.me/" 
              target="_blank"
              className="p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full text-white shadow-lg shadow-green-500/30"
            >
              <FaWhatsapp size={28} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, rotate: 5 }}
              href="https://linkedin.com" 
              target="_blank"
              className="p-4 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full text-white shadow-lg shadow-blue-500/30"
            >
              <FaLinkedin size={28} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, rotate: -5 }}
              href="https://github.com" 
              target="_blank"
              className="p-4 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full text-white shadow-lg shadow-gray-500/30"
            >
              <FaGithub size={28} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, rotate: 5 }}
              href="mailto:email@example.com" 
              className="p-4 bg-gradient-to-br from-red-500 to-orange-500 rounded-full text-white shadow-lg shadow-red-500/30"
            >
              <FaEnvelope size={28} />
            </motion.a>
          </div>
        </div>
      </section>

      {/* Certificate viewer modal (supports images and PDFs) */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="relative w-full max-w-4xl h-[80vh]">
            <div className="absolute top-3 right-3 z-50 flex items-center gap-2">
              <a
                href={encodeURI(selectedCert.image)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded bg-white/10 text-white text-sm hover:bg-white/20"
              >
                Open
              </a>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-full bg-black/50 hover:bg-black/60"
                aria-label="Close certificate"
              >
                <FaTimes className="text-white" />
              </button>
            </div>

            <div className="relative w-full h-full rounded-lg overflow-hidden bg-slate-900/80 p-4">
              {/* Render differently for PDFs vs images */}
              {selectedCert.image && selectedCert.image.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  src={encodeURI(selectedCert.image)}
                  title={selectedCert.title}
                  className="w-full h-full border-0 bg-white"
                />
              ) : (
                <div className="relative w-full h-full">
                  <Image src={encodeURI(selectedCert.image)} alt={selectedCert.title} fill className="object-contain" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
