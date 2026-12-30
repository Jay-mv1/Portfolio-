"use client";

import SidebarPortfolioTemplate from "./sidebar-portfolio-template";

export default function DemoCustom() {
  return (
    <SidebarPortfolioTemplate
      name="Jayesh Dilip Koyale"
      role="B.Tech CSE Student · AI, Data & Software Engineering"
      bio="Focused on practical AI systems, full-stack web applications, and data-driven engineering. Building clean interfaces and reliable Python backends."
      email="jayeshkoyale@example.com"
      cvUrl="/Jayesh_Koyale_Intern_Resume.pdf"
      city="Pune / Loni Kalbhor"
      timeZone="Asia/Kolkata"
      available={true}
      headline="AI, Data & Full-Stack Developer"
      tagline="B.Tech CSE student at MIT ADT University building practical RAG systems, React/Supabase web apps, and telemetry tools."
      details={[
        { icon: "pin", label: "Pune / Loni Kalbhor, India" },
        { icon: "cap", label: "MIT ADT University" },
        { icon: "briefcase", label: "Open to remote & local internships" },
        { icon: "clock", label: "IST (UTC+5:30)" },
      ]}
      socials={[
        {
          label: "GitHub",
          href: "https://github.com/Jay-mv1",
          icon: "github",
        },
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/jayesh-koyale-3b3475334/",
          icon: "linkedin",
        },
        {
          label: "Email",
          href: "mailto:jayeshkoyale@example.com",
          icon: "mail",
        },
      ]}
      about={[
        "I'm a B.Tech Computer Science and Engineering student at MIT Art, Design and Technology University (Loni Kalbhor, Pune). I enjoy turning ideas into working software—from local LLM/RAG pipelines in Python to full-stack web apps in React and Supabase.",
        "Currently looking for AI, Data Science, or Software Engineering internships (remote or local around Pune/Maharashtra; not relocating to Bangalore).",
      ]}
      keySkills={[
        "Python",
        "React",
        "Supabase",
        "Ollama / RAG",
        "Streamlit",
        "Data Analysis",
      ]}
      experience={[
        {
          company: "StudySphere (pbl)",
          roles: [
            {
              title: "Full-Stack Web App",
              type: "Core Project",
              start: "2026",
              end: "Present",
              summary:
                "Study buddy web application built with React, Vite, and Supabase.",
              highlights: [
                "Implemented authentication, peer matching with connection notifications, and career/exam tracking.",
                "Integrated Pune and Loni Kalbhor library listings with interactive Google Maps embeds and a rule-based chatbot.",
              ],
              skills: ["React", "Supabase"],
            },
          ],
        },
        {
          company: "local-rag-aicte",
          roles: [
            {
              title: "Offline RAG CLI & Eval Suite",
              type: "AI Project",
              start: "Dec 2026",
              end: "Dec 2026",
              summary:
                "Offline Python Retrieval-Augmented Generation pipeline built with Ollama (phi4-mini, nomic-embed-text), pypdf, and numpy.",
              highlights: [
                "Built local PDF ingestion, chunking, vector retrieval, and CLI querying without external APIs.",
                "Created an evaluation runner and graded outputs for hallucination and accuracy.",
              ],
              skills: ["Python", "Ollama / RAG"],
            },
          ],
        },
        {
          company: "CodSoft (CODSOFT)",
          roles: [
            {
              title: "AI Internship Apps",
              type: "Internship",
              start: "2026",
              end: "Aug 2026",
              summary:
                "Three Python & Streamlit AI applications delivered during the summer internship.",
              highlights: [
                "Built a rule-based chatbot, Minimax Tic-Tac-Toe AI, and a cosine-similarity recommendation system.",
              ],
              skills: ["Python", "Streamlit"],
            },
          ],
        },
        {
          company: "F1 Race Strategy & Telemetry Lab",
          roles: [
            {
              title: "Personal Data Science Build",
              type: "Project",
              start: "Dec 2026",
              end: "Present",
              summary:
                "Python project using fastf1 for tire degradation modeling, pit window analysis, and telemetry comparisons.",
              highlights: [
                "Analyzed stint degradation and lap telemetry to explore pit strategy trade-offs.",
              ],
              skills: ["Python", "Data Analysis"],
            },
          ],
        },
        {
          company: "Custom Retro Arcade Box",
          roles: [
            {
              title: "Hardware & Software Build",
              type: "Project",
              start: "Jun 2026",
              end: "Jun 2026",
              summary: "Independent custom retro arcade cabinet build.",
              highlights: [
                "Integrated hardware controls and emulation software into a standalone enclosure.",
              ],
              skills: [],
            },
          ],
        },
      ]}
      education={[
        {
          school: "MIT Art, Design and Technology University",
          degree: "B.Tech in Computer Science and Engineering",
          start: "2024",
          end: "Present",
          summary:
            "School of Computing, Loni Kalbhor, Pune. Research paper submitted to ICSFT 2027 (Paper ID 63) on AI and Data Science for Sustainable Development.",
        },
      ]}
      skills={[
        {
          name: "Languages",
          items: [
            { name: "Python", level: 90 },
            { name: "JavaScript", level: 80 },
            { name: "TypeScript", level: 75 },
            { name: "SQL", level: 75 },
            { name: "C / C++", level: 70 },
          ],
        },
        {
          name: "Web & Backend",
          items: [
            { name: "React", level: 85 },
            { name: "Vite", level: 80 },
            { name: "Tailwind CSS", level: 80 },
            { name: "Supabase", level: 80 },
            { name: "MongoDB", level: 70 },
          ],
        },
        {
          name: "AI & Data",
          items: [
            { name: "Ollama / RAG", level: 85 },
            { name: "pypdf", level: 80 },
            { name: "numpy", level: 80 },
            { name: "fastf1", level: 75 },
            { name: "Streamlit", level: 80 },
            { name: "scikit-learn", level: 75 },
          ],
        },
        {
          name: "Tools",
          items: [
            { name: "Git & GitHub", level: 85 },
            { name: "VS Code", level: 90 },
            { name: "Google Colab", level: 80 },
            { name: "Jira", level: 70 },
          ],
        },
      ]}
      contactTitle="Let's connect"
      contactText="Open to remote or Pune-based AI, Data Science, and Software Engineering internships. Feel free to reach out via email or LinkedIn."
    />
  );
}