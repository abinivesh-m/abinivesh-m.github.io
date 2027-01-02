export const stats = [
  { label: 'CGPA at SKCET', value: '9.1/10', sub: 'B.E. ECE · Class of 2029' },
  { label: 'Internships', value: '2', sub: 'Embedded systems & software' },
  { label: 'Featured projects', value: '7', sub: 'Source code on GitHub' },
  { label: 'AquaHack 2.0', value: '133', sub: 'Participants across 37 teams' },
] as const

export const projects = [
  {
    id: 'nexus-shield',
    name: 'NexusShield',
    tagline: 'AI Scam Detection Engine',
    description:
      'Checks employer domains and scores job offers for fraud risk. Gemini explains warning signs, and HMAC-SHA256 receipts let users detect tampering.',
    tech: ['Flutter', 'FastAPI', 'PostgreSQL', 'Google Gemini', 'HMAC-SHA256', 'Vercel'],
    live: 'https://github.com/abinivesh-m/Nexus-Shield/releases/latest',
    github: 'https://github.com/abinivesh-m/Nexus-Shield',
    impact: '38 backend tests',
    image: '/assets/screenshot-nexus.png',
  },
  {
    id: 'skillnexus',
    name: 'SkillNexus AI',
    tagline: '6-Agent Career Orchestration Platform',
    description:
      'Students choose a target role and see which skills to learn next. The FastAPI backend recalculates readiness scores as students master new skills.',
    tech: ['Python', 'FastAPI', 'LLM Agents', 'Docker', 'Cloud Run'],
    live: 'https://skillnexus-ai.vercel.app/',
    github: 'https://github.com/abinivesh-m/Skillnexus-ai',
    impact: 'Team Lead · Six AI agents',
    image: '/assets/screenshot-skillnexus.png',
  },
  {
    id: 'trackx',
    name: 'TrackX',
    tagline: 'City-Wide ANPR Vehicle Intelligence',
    description:
      'Combines plate OCR, vehicle appearance and timestamps to match sightings across CCTV feeds. A FastAPI backend serves the results to a React dashboard.',
    tech: ['Python', 'OpenCV', 'ONNX', 'FastAPI', 'React', 'SIH 2026'],
    github: 'https://github.com/abinivesh-m/TrackX',
    impact: 'Team Lead · BEL challenge SIH26127',
    image: '/assets/screenshot-trackx.png',
  },
  {
    id: 'roadsos',
    name: 'RoadSOS',
    tagline: 'Driver Monitoring & Emergency Response',
    description:
      'The prototype detects phone use with YOLOv8 and tracks eye closure with MediaPipe. A simulated crash starts a 15-second countdown so the driver can cancel a GPS-based SOS.',
    tech: ['Python', 'YOLOv8', 'MediaPipe', 'Streamlit'],
    github: 'https://github.com/abinivesh-m/RoadSOS-AI',
    impact: 'Driver monitoring · GPS alerts',
    image: '/assets/screenshot-trackx.png',
  },
  {
    id: 'waterlog',
    name: 'Waterlog Watch',
    tagline: 'AI Flood Alerts',
    description:
      'Crowd-sourced AI-verified street flooding alerts for Indian cities. Serverless AWS (Lambda, API Gateway, DynamoDB, S3, Bedrock, Location Service) with geohash queries and multilingual support (Tamil/Hindi/English).',
    tech: ['Flutter', 'AWS Lambda', 'DynamoDB', 'Bedrock', 'S3'],
    live: 'https://lwj4clgh53.execute-api.ap-south-1.amazonaws.com/dashboard',
    github: 'https://github.com/abinivesh-m/waterlog-watch',
    impact: 'Bharat Builds Tour · AWS Serverless · Multilingual flood alerts',
    image: '/assets/screenshot-nexus.png',
  },
  {
    id: 'dejavu',
    name: 'Deja Vu',
    tagline: 'On-call SRE Agent',
    description:
      'On-call SRE agent with long-term incident memory using Hindsight + Groq. 97% incident recall with cited fix history vs 31% without memory.',
    tech: ['Python', 'FastAPI', 'Hindsight', 'Groq'],
    live: 'https://dejavu-tau.vercel.app',
    github: 'https://github.com/abinivesh-m/dejavu',
    impact: '97% recall vs 31% · Auditable fix history · On-call SRE agent',
    image: '/assets/screenshot-skillnexus.png',
  },
  {
    id: 'claimshield',
    name: 'ClaimShield',
    tagline: 'AI Claim Verification',
    description:
      'Breaks text into verifiable claims, searches live web sources, returns verdicts (Verified/Disputed/False) with confidence scores and citations. HackGlobal 2026 RAG track.',
    tech: ['Python', 'FastAPI', 'RAG', 'Tavily'],
    live: 'https://claimshield-pi.vercel.app',
    github: 'https://github.com/abinivesh-m/ClaimShield',
    impact: 'HackGlobal 2026 · Real-time verification · Trust score 0–100',
    image: '/assets/screenshot-trackx.png',
  },
] as const

export const experience = [
  {
    role: 'Embedded Systems Intern',
    company: 'SYNKOC IT Services',
    type: 'Virtual',
    period: 'Oct 2026 – Nov 2026',
    description: 'Independently built the Smart EV Monitoring & Anti-Theft System using IoT during an internship through the AICTE Internship Portal.',
  },
  {
    role: 'Software Engineering Intern',
    company: 'Thiranex',
    type: 'Remote',
    period: 'May 2026 – Jun 2026',
    description:
      'Shipped responsive full-stack features after code reviews with senior engineers. Automated lint checks and tests on every merge with GitHub Actions.',
  },
  {
    role: 'Founder & Student Coordinator',
    company: 'TechCloud, SKCET',
    type: 'Student club',
    period: '2026 – Present',
    description: 'Led AquaHack 2.0, built the judging dashboard and results portal, and managed assessments to select 17 finalist teams across two tracks.',
  },
  {
    role: 'HackerRank Campus Crew',
    company: 'SKCET',
    type: 'Student community',
    period: 'Nov 2026 – Present',
    description:
      'Lead a coding community of 500+ peers. Authored and ran Mission 404, a six-problem contest open to students across departments.',
  },
  {
    role: 'Campus Ambassador',
    company: 'Unlox Academy',
    type: 'Remote',
    period: 'Apr 2026 – Aug 2026',
    description:
      'Drove student-community growth and career-program outreach across campus networks; acted as the organization–student communication bridge.',
  },
  {
    role: 'Member',
    company: 'Google Developer Group (GDG) Coimbatore',
    type: 'Coimbatore',
    period: 'Nov 2026 – Present',
    description: 'Participated in developer community events and technical workshops.',
  },
  {
    role: 'Class Representative',
    company: 'SKCET – B.E. ECE',
    type: 'On Campus',
    period: 'Aug 2025 – Present',
    description: 'Elected by 60+ engineering peers. Coordinate academic deadlines and technical events with faculty.',
  },
] as const

export const achievements = [
  'BIMSTEC AI Road Safety Hackathon, IIT Madras: Top 5 of 20 finalists (21,000+ registrations).',
  'ChurnZero 26, IIT Kharagpur: 4th place with Team NexusAI.',
  'Smart India Hackathon 2026: Top 50 of 750 teams in SKCET’s internal round (BEL challenge SIH26127).',
  'Rank 8 — Season 2, National Cloud & AI Innovation Challenge (3SVK; 3.4K+ participants)',
  'Finalist — IEEE SmartAIthon 2026 (IEEE Smart Cities AI Hackathon, Karpagam College)',
  'Finalist — CodeSprint: One Shot Challenge (Oriental College of Technology, Bhopal)',
] as const

export const certifications = [
  'HackerRank Software Engineer Intern certification (ID: 6B083196A958)',
  'AI For Everyone — DeepLearning.AI / Coursera',
  'Google Data Analytics Capstone — Coursera',
  'CCNA: Networking Basics — Coursera (Logical Operations)',
  'Programming Fundamentals — Coursera (Duke University)',
  'The Fledgling — Infosys (ID: 836IW54LX3)',
] as const

export const skills = {
  languages: ['Python', 'SQL', 'HTML', 'CSS'],
  electronics: ['Embedded systems', 'IoT', 'Circuit simulation (eSim)', 'Wireless channel estimation', 'NVIDIA Sionna'],
  backend: ['FastAPI', 'REST APIs', 'SQLAlchemy', 'Pydantic', 'PostgreSQL', 'SQLite', 'DynamoDB', 'JWT', 'bcrypt', 'HMAC-SHA256', 'rate limiting', 'CORS'],
  ai: ['Google Gemini API', 'LLM integration', 'prompt engineering', 'agentic workflows', 'scikit-learn', 'ONNX', 'YOLO', 'MediaPipe', 'NVIDIA Nemotron 3', 'Amazon Bedrock', 'Groq', 'Tavily'],
  mobile: ['Flutter (Dart)'],
  devops: ['Git', 'GitHub Actions (CI/CD)', 'Vercel', 'AWS (Lambda, API Gateway, DynamoDB, S3, Bedrock)', 'Docker', 'Postman', 'Linux CLI'],
} as const

export const leetcode = {
  badge: 'Knight',
  rating: '1,964',
  topPercent: '3.25%',
  solved: 224,
  hard: 39,
  url: 'https://leetcode.com/u/Abinivesh__M/',
} as const
