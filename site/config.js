window.CONFIG = {
  name: "Abinivesh M",
  role: "B.E. ECE · SKCET · Class of 2029",
  location: "Coimbatore, Tamil Nadu, India",
  status: "Open to work & internships",
  accentColor: "#ff9a4d",
  headingFont: "Anton, sans-serif",
  bodyFont: "Inter, sans-serif",
  
  about: {
    eyebrow: "01 — ABOUT ME",
    title: "From EV monitoring to flood alerts.",
    paragraph: "I study electronics and communication engineering at SKCET in Coimbatore. My projects range from testing wireless channel estimators to building an AWS service that checks whether a route crosses flooded streets.",
    stats: [
      { value: "9.1/10", label: "CGPA at SKCET", sub: "B.E. ECE · Class of 2029" },
      { value: "2", label: "Internships", sub: "Embedded systems & software" },
      { value: "4th", label: "ChurnZero 26", sub: "IIT Kharagpur · Team NexusAI" },
      { value: "7", label: "Featured projects", sub: "Source code on GitHub" }
    ]
  },

  projects: [
    {
      id: "skillnexus",
      title: "SkillNexus AI",
      tagline: "Career planning",
      award: "Team Lead · Six AI agents",
      desc: "Students choose a target role and see which skills to learn next. I built the FastAPI backend and a simulator that updates the readiness score as students master new skills.",
      tech: ["Python", "FastAPI", "Google Gemini API", "Docker", "Cloud Run"],
      github: "https://github.com/abinivesh-m/Skillnexus-ai",
      live: "https://skillnexus-ai.vercel.app/",
      image: "media/screenshot-skillnexus.png"
    },
    {
      id: "edge6g",
      title: "edge6g",
      tagline: "Wireless channel estimation",
      award: "Open source · Apache-2.0",
      desc: "On synthetic channels, CUDA Graphs sped up inference by about 2.5× in FP32 and 3× in FP16 over eager execution on an idle RTX 3050 laptop GPU. Separate runs used NVIDIA Sionna for 3GPP CDL channels.",
      tech: ["Python", "PyTorch", "CUDA Graphs", "ONNX Runtime", "NVIDIA Sionna", "Docker", "GitHub Actions"],
      github: "https://github.com/abinivesh-m/edge6g",
      image: "media/screenshot-edge6g.png"
    },
    {
      id: "nexus-shield",
      title: "NexusShield",
      tagline: "AI Scam Detection Engine",
      award: "38 backend tests",
      desc: "Checks employer domains and scores job offers for fraud risk. Gemini explains warning signs, and HMAC-SHA256 receipts let users detect tampering.",
      tech: ["Python", "FastAPI", "PostgreSQL", "Google Gemini API", "unittest", "HMAC-SHA256"],
      github: "https://github.com/abinivesh-m/Nexus-Shield",
      live: "https://github.com/abinivesh-m/Nexus-Shield/releases/latest",
      image: "media/screenshot-nexusshield-zoomed.png"
    },
    {
      id: "trackx",
      title: "TrackX",
      tagline: "Multi-camera vehicle tracking",
      award: "SIH 2026 · Top 50 of 750 teams in SKCET’s internal round",
      desc: "Team Lead for BEL challenge SIH26127. TrackX combines licence plate OCR, vehicle appearance and timestamps to match sightings across CCTV feeds. A React dashboard maps each vehicle’s route.",
      tech: ["Python", "OpenCV", "YOLO", "FastAPI", "React"],
      github: "https://github.com/abinivesh-m/TrackX",
      image: "media/screenshot-trackx.png"
    },
    {
      id: "roadsos",
      title: "RoadSOS",
      tagline: "Driver Safety & Emergency Response",
      award: "BIMSTEC, IIT Madras — Top 5 of 20 finalists (21,000+ registrations)",
      desc: "The prototype uses YOLOv8 to detect phone use and MediaPipe to monitor eye closure. A simulated crash starts a 15-second countdown so the driver can cancel a GPS-based SOS.",
      tech: ["Python", "YOLOv8", "MediaPipe", "Streamlit", "GPS"],
      github: "https://github.com/abinivesh-m/RoadSOS-AI",
      image: "media/screenshot-roadsos.png"
    },
    {
      id: "waterlog",
      title: "Waterlog Watch",
      tagline: "Flood reporting and route checks",
      award: "Serverless API · AWS",
      desc: "Residents can report flooded streets and check their planned routes. A DynamoDB geohash index locates nearby reports, and time-to-live rules remove outdated entries.",
      tech: ["Python", "FastAPI", "AWS Lambda", "API Gateway", "DynamoDB"],
      github: "https://github.com/abinivesh-m/waterlog-watch",
      live: "https://lwj4clgh53.execute-api.ap-south-1.amazonaws.com/dashboard",
      image: "media/screenshot-waterlog.png"
    },
    {
      id: "dejavu",
      title: "Deja Vu",
      tagline: "On-Call SRE Agent with Memory",
      award: "Hackathon prototype",
      desc: "SRE incident response assistant designed to recall past incident solutions and suggest troubleshooting steps for developer alerts.",
      tech: ["Python", "FastAPI", "Gemini API", "Streamlit"],
      github: "https://github.com/abinivesh-m/dejavu",
      live: "https://dejavu-tau.vercel.app",
      image: "media/screenshot-dejavu.png"
    }
  ],

  skills: {
    "Languages & Web": ["Python", "SQL", "HTML5", "CSS3", "React", "Streamlit"],
    "Backend & Databases": ["FastAPI (Async APIs)", "REST APIs", "PostgreSQL", "SQLite", "DynamoDB"],
    "Embedded & Wireless": ["Embedded Systems (IoT)", "Wireless Channel Estimation", "NVIDIA Sionna", "eSim (IIT Bombay / SINE)"],
    "AI, LLMs & Vision": ["PyTorch", "CUDA Graphs", "ONNX Runtime", "Google Gemini API", "Amazon Bedrock", "OpenCV", "YOLOv8", "MediaPipe", "Prompt Engineering"],
    "Cloud, DevOps & Tools": ["AWS (Lambda, API Gateway, S3)", "Docker", "Git", "GitHub Actions (CI/CD)", "pytest (TDD)", "Linux CLI", "Postman", "Vercel"]
  },

  resume: {
    eyebrow: "04 — RÉSUMÉ",
    experience: [
      {
        role: "Embedded Systems Intern (Virtual)",
        company: "SYNKOC IT Services, Bangalore",
        period: "Oct 2026 – Nov 2026",
        desc: "Independently built the Smart EV Monitoring & Anti-Theft System using IoT. A SYNKOC instructor approved the capstone for this internship through the AICTE Internship Portal.",
        verify: [
          { label: "Certificate · IC-2026-072", href: "media/SYNKOC-IC-2026-072-Embedded-Systems-Certificate.pdf" },
          { label: "Recommendation Letter · LOR-2026-070", href: "media/SYNKOC-LOR-2026-070-Recommendation-Letter.pdf" }
        ]
      },
      {
        role: "Software Engineering Intern",
        company: "Thiranex (Remote)",
        period: "May 2026 – Jun 2026",
        desc: "Shipped responsive full-stack features after code reviews with senior engineers. Automated lint checks and tests on every merge with GitHub Actions."
      },
      {
        role: "Founder & Student Coordinator",
        company: "TechCloud, SKCET",
        period: "2026 – Present",
        desc: "Led AquaHack 2.0 for 133 participants across 37 teams. Built the event website, judging dashboard and results portal. Managed assessments to select 17 finalist teams across two tracks."
      },
      {
        role: "HackerRank Campus Crew",
        company: "SKCET",
        period: "Nov 2026 – Present",
        desc: "Lead a coding community of 500+ peers and coach members in Python. Authored and ran Mission 404, a six-problem contest open to students across departments."
      },
      {
        role: "Class Representative",
        company: "Dept. of ECE, SKCET",
        period: "Aug 2025 – Present",
        desc: "Elected by 60+ engineering peers. Coordinate academic deadlines and technical events with faculty."
      }
    ],
    education: [
      {
        degree: "B.E. Electronics & Communication Engineering",
        institution: "Sri Krishna College of Engineering & Technology (SKCET), Coimbatore",
        period: "Aug 2025 – Aug 2029 (Expected)",
        details: "CGPA: 9.1 / 10.0 (Current)"
      },
      {
        degree: "AMD ROCm™ Certified Associate",
        institution: "AMD AI Academy",
        period: "25 Dec 2026 – 25 Dec 2028",
        details: "Scored 100% on the first attempt.",
        verify: [
          { label: "Verify on Credly", href: "https://www.credly.com/badges/00af61d2-f823-4130-83f8-97647a0c40bd/public_url" }
        ]
      }
    ]
  },

  contact: {
    eyebrow: "05 — CONTACT",
    title: "Let’s talk.",
    email: "abinivesh.1203@gmail.com",
    phone: "+91 77084 63449",
    github: "https://github.com/abinivesh-m",
    linkedin: "https://www.linkedin.com/in/abinivesh-m-883052380/",
    leetcode: "https://leetcode.com/u/Abinivesh__M/"
  }
};
