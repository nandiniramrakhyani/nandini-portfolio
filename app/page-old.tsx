'use client'

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState<any>(null);

  const projects = [
    {
      title: "AI-Powered Interview Platform",
      role: "System Architect & Backend Engineer",
      desc: "Fully scalable AI-based interviewing system handling parallel sessions.",
      details: `Designed dynamic AI assistant generation based on job descriptions. Built real-time chat + voice interview flow with session management. Implemented automated evaluation and scoring engine. Created structured interview data persistence. Built secure multi-tenant architecture. Integrated speech-to-text and AI response processing. Optimized PostgreSQL indexing for high query loads.`
    },
    {
      title: "Multi-Tenant Job Drive Management System",
      role: "Backend System Designer",
      desc: "Credit-based SaaS with RBAC and automation.",
      details: `Designed role-based access control, permission engine, credit locking & release system. Built expiry cron jobs, usage tracking, modular backend middleware and secure authentication.`
    },
    {
      title: "AI Resume & Job Intelligence Engine",
      role: "System Engineer",
      desc: "Resume parsing + JD comparison engine.",
      details: `Extracted structured skill data, implemented OCR fallback, generated evaluation outputs, handled corrupted files, optimized large document processing.`
    },
    {
      title: "Real-Time AI Voice Interaction System",
      role: "AI Systems Developer",
      desc: "Voice-based AI interaction system.",
      details: `Implemented WebRTC, voice streaming, live transcription, AI context handling and parallel session management.`
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans">

      {/* Hero */}
      <section className="text-center py-28 px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          AI Systems Engineer | Full-Stack Developer | Scalable Architecture Specialist
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto">
          I design and build production-grade AI platforms combining real-time interaction, intelligent evaluation systems, secure multi-user architecture and performance-optimized databases. My work focuses on transforming complex workflows into scalable AI products.
        </p>
      </section>

      {/* About */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-gray-400 mb-6">
          I specialize in building intelligent systems end-to-end — from architecture design to deployment.
        </p>

        <ul className="text-gray-400 space-y-2">
          <li>• Real-time AI interview systems</li>
          <li>• Multi-user SaaS architectures</li>
          <li>• Credit-based usage engines</li>
          <li>• Voice-based AI systems</li>
          <li>• Resume & JD intelligence systems</li>
          <li>• Secure authentication & database optimization</li>
        </ul>
      </section>

      {/* Projects */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Featured Work</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="bg-white/5 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-400 mt-1">{p.role}</p>
              <p className="text-gray-400 mt-2">{p.desc}</p>
              <button onClick={() => setActiveProject(p)} className="underline mt-3 text-sm">View Details</button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Experience</h2>

        <div className="mb-8">
          <h3 className="text-xl font-semibold">AMATEC</h3>
          <p className="text-gray-400 text-sm">Jr. Automation Developer</p>
          <ul className="text-gray-400 mt-3 space-y-1 text-sm">
            <li>• Built scalable SaaS backend using Node.js & PostgreSQL</li>
            <li>• Designed database schemas & optimized queries</li>
            <li>• Deployed apps on Linux cloud servers</li>
            <li>• Integrated WhatsApp API with Zoho Desk</li>
            <li>• Built workflows in Monday.com & Make.com</li>
            <li>• Integrated multiple third-party APIs</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold">Civica</h3>
          <p className="text-gray-400 text-sm">Software Developer Trainee</p>
          <ul className="text-gray-400 mt-3 space-y-1 text-sm">
            <li>• Built CRUD applications using .NET & C#</li>
            <li>• Learned MVC architecture & .NET Core</li>
            <li>• Gained hands-on experience in backend development fundamentals</li>
          </ul>
        </div>
      </section>

      {/* Modal */}
      {activeProject && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
          <div className="bg-gray-900 p-6 rounded-xl max-w-lg">
            <h3 className="text-xl font-bold">{activeProject.title}</h3>
            <p className="text-gray-400 mt-4 whitespace-pre-line">{activeProject.details}</p>
            <button onClick={() => setActiveProject(null)} className="mt-4 bg-white text-black px-4 py-2 rounded">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-10 text-gray-400 border-t border-gray-800">
        © {new Date().getFullYear()} YourName
      </footer>
    </div>
  );
}
