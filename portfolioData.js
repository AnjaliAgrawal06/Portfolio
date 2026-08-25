/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION DATA - ANJALI (GLA UNIVERSITY)
 * ============================================================================
 * 2nd Year B.Tech CS-AIML Student at GLA University
 * Specialized in Python, SQL, ETL Pipelines, Data Analytics & AI/ML
 */

window.portfolioData = {
  // --------------------------------------------------------------------------
  // 1. Personal & Contact Information
  // --------------------------------------------------------------------------
  personalInfo: {
    name: "Anjali",
    title: "2nd Year B.Tech CS-AIML Student @ GLA University | AI & ML Aspirant",
    headline: "Transforming raw data into intelligent insights through Python, SQL, ETL Pipelines & Cloud concepts.",
    bio: "Passionate 2nd-year B.Tech Computer Science student specializing in Artificial Intelligence & Machine Learning at GLA University. Focused on Python development, relational databases, complex SQL queries, automated ETL data pipelines, and machine learning model implementation. Knowledge of Cloud Computing Fundamentals.",
    status: "2nd Year B.Tech CS-AIML Student @ GLA University | Open to Internships",
    location: "GLA University, Mathura, UP, India",
    email: "anjali.agrawal_cs.aiml25@gla.ac.in",
    phone: "+91 9897XXX",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    resumeUrl: "#", // Update with your resume link (e.g., Google Drive link or PDF)
  },

  // --------------------------------------------------------------------------
  // 2. Social Media & Code Profiles
  // --------------------------------------------------------------------------
  socialLinks: [
    { name: "GitHub", url: "https://github.com", icon: "github" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
    { name: "LeetCode", url: "https://leetcode.com", icon: "code" },
    { name: "Kaggle", url: "https://kaggle.com", icon: "book-open" },
    { name: "Email", url: "mailto:anjali.agrawal_cs.aiml25@gla.ac.in", icon: "mail" },
  ],

  // --------------------------------------------------------------------------
  // 3. Quick Achievements & Statistics Counter
  // --------------------------------------------------------------------------
  stats: [
    { label: "B.Tech Academic Year", value: "2nd Year" },
    { label: "CPI Score", value: "8.79 / 10" },
    { label: "Completed Projects", value: "3+" },
    { label: "Certifications", value: "2" },
  ],

  // --------------------------------------------------------------------------
  // 4. About Me Highlights
  // --------------------------------------------------------------------------
  about: {
    summary: `I am currently pursuing my B.Tech in Computer Science & Engineering with a specialization in Artificial Intelligence and Machine Learning (CS-AIML) at GLA University, Mathura. My core technical strengths lie in Python programming, database management, writing advanced SQL queries, and building automated ETL (Extract, Transform, Load) pipelines for data processing.`,
    highlights: [
      "2nd Year Student at GLA University pursuing B.Tech CS with AI & ML Specialization",
      "Proficient in Python Programming, Pandas, NumPy, and Scikit-Learn",
      "Began programming in college learning C",
      "Hands-on expertise in SQL (Queries, Joins, CTEs, Indexes) & Relational Databases",
      "Experienced in building automated ETL Data Pipelines for data extraction & cleaning",
      "Familiar with Machine Learning concepts, Regression/Classification, and Data Visualization",
      "Certified in AZ-900 (Azure Fundamentals)",
    ],
    interests: [
      "ETL Data Pipelines",
      "SQL Database Design",
      "Machine Learning",
      "Python Automation",
      "Data Analytics",
      "Data Structures & Algorithms",
    ],
  },

  // --------------------------------------------------------------------------
  // 5. Skills & Tech Stack (Grouped by Category)
  // --------------------------------------------------------------------------
  skills: [
    {
      category: "Python & Machine Learning",
      items: [
        { name: "Python 3 Core & OOP", level: 92, tag: "Advanced" },
        { name: "Data Manipulation (Pandas & NumPy)", level: 88, tag: "Advanced" },
        { name: "Machine Learning (Scikit-Learn)", level: 80, tag: "Proficient" },
        { name: "Data Visualization (Matplotlib & Seaborn)", level: 85, tag: "Advanced" },
      ],
    },
    {
      category: "Databases & ETL Pipelines",
      items: [
        { name: "SQL (Queries, Joins, CTEs, Aggregations)", level: 90, tag: "Expert" },
        { name: "ETL Pipeline Architecture & Automation", level: 85, tag: "Advanced" },
        { name: "Database Design (MySQL / PostgreSQL / SQLite)", level: 82, tag: "Advanced" },
        { name: "Data Cleaning & Preprocessing", level: 88, tag: "Advanced" },
      ],
    },
    {
      category: "Core CS & Tools",
      items: [
        { name: "Data Structures & Algorithms (Python)", level: 82, tag: "Proficient" },
        { name: "Git & GitHub Version Control", level: 85, tag: "Advanced" },
        { name: "Flask / FastAPI Basics", level: 78, tag: "Proficient" },
        { name: "Jupyter Notebook & VS Code", level: 95, tag: "Expert" },
      ],
    },
  ],

  // --------------------------------------------------------------------------
  // 6. Portfolio Projects
  // --------------------------------------------------------------------------
  projects: [
    {
      id: 1,
      title: "Book My Show Clone",
      tagline: "Responsive web application clone of the popular movie ticketing platform.",
      description: "Developed a fully responsive frontend clone of BookMyShow using HTML, CSS, and JavaScript. The application features a modern UI, dynamic movie listings, and an interactive seat selection interface that simulates the real ticket booking experience.",
      category: "web",
      featured: true,
      image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800",
      tags: ["HTML", "CSS", "JavaScript", "Responsive Design", "UI/UX"],
      demoUrl: "https://github.com/example/bookmyshow-clone",
      githubUrl: "https://github.com/example/bookmyshow-clone",
      highlights: [
        "Implemented interactive seat booking layout with dynamic price calculation.",
        "Built responsive carousels for movie and event discovery.",
        "Designed a sleek, dark-themed UI matching the original platform."
      ],
    },
    {
      id: 2,
      title: "Weather Detecting ETL Pipeline",
      tagline: "Automated data pipeline for extracting and analyzing meteorological data.",
      description: "Designed and built an automated ETL data pipeline in Python that extracts real-time weather data from external APIs, cleans and transforms the data using Pandas, and automatically loads structured records into a SQL database for historical weather trend analysis.",
      category: "fullstack",
      featured: true,
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&q=80&w=800",
      tags: ["Python", "SQL", "ETL Pipelines", "Pandas", "Weather API"],
      demoUrl: "https://github.com/example/weather-etl-pipeline",
      githubUrl: "https://github.com/example/weather-etl-pipeline",
      highlights: [
        "Automated extraction and validation of daily weather metrics from external APIs.",
        "Configured error handling and automated logging during Pandas transformations.",
        "Optimized SQL table schema design for fast analytical querying of climate trends."
      ],
    }
  ],

  // --------------------------------------------------------------------------
  // 7. Work & Practical Experience
  // --------------------------------------------------------------------------
  experience: [
    {
      id: 1,
      role: "Academic Projects & Practical Lab Training",
      company: "GLA University - Dept. of Computer Science & AI",
      period: "2025 - Present",
      location: "Mathura, UP",
      description: "Actively working on practical laboratory assignments, data structures implementations, database management systems, and team-based machine learning projects as part of the CS-AIML curriculum.",
      achievements: [
        "Designed and implemented 5+ end-to-end Python & SQL projects",
        "Consistently maintained a high academic GPA of 8.79 / 10 in core CS subjects",
        "Participated in university coding competitions, technical workshops, and hackathons",
      ],
    },
  ],

  // --------------------------------------------------------------------------
  // 8. Education & Degrees
  // --------------------------------------------------------------------------
  education: [
    {
      id: 1,
      degree: "B.Tech in Computer Science & Engineering (Spl. in AI & ML)",
      institution: "GLA University, Mathura",
      period: "2025 - 2029 (Currently in 2nd Year)",
      grade: "CGPA: 8.79 / 10.0",
      highlights: "Key Coursework: Data Structures & Algorithms, Object-Oriented Programming (Python), Database Management Systems (DBMS), SQL, Machine Learning Foundations, and Discrete Mathematics.",
    },
  ],

  // --------------------------------------------------------------------------
  // 9. Services & Skills Offered
  // --------------------------------------------------------------------------
  services: [
    {
      id: 1,
      title: "ETL Pipeline Development",
      description: "Building automated data pipelines in Python to extract, clean, transform, and load raw datasets into databases.",
      icon: "server",
    },
    {
      id: 2,
      title: "SQL Queries & Database Management",
      description: "Writing optimized SQL queries, schema designs, table joins, CTEs, and managing relational databases.",
      icon: "code-2",
    },
    {
      id: 3,
      title: "Machine Learning Model Development",
      description: "Building predictive ML regression and classification models in Python using Pandas & Scikit-Learn.",
      icon: "zap",
    },
    {
      id: 4,
      title: "Data Analysis & Visualization",
      description: "Analyzing complex datasets to extract meaningful trends using Matplotlib, Seaborn, and SQL aggregations.",
      icon: "layout",
    },
  ],

  // --------------------------------------------------------------------------
  // 10. Certifications & Badges
  // --------------------------------------------------------------------------
  certifications: [
    {
      id: 1,
      title: "Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      date: "2026",
      credentialUrl: "file:///C:/Users/anjal/Downloads/Azure Fundamentals.pdf",
    },
    {
      id: 2,
      title: "SQL & Relational Database Essentials",
      issuer: "HackerRank / Udemy",
      date: "2025",
      credentialUrl: "#",
    },
    {
      id: 3,
      title: "Machine Learning Foundations",
      issuer: "DeepLearning.AI / Coursera",
      date: "2025",
      credentialUrl: "#",
    },
    {
      id: 4,
      title: "Data Engineering & ETL Pipelines Basics",
      issuer: "Cognitive Class / IBM",
      date: "2024",
      credentialUrl: "#",
    },
  ],
};
