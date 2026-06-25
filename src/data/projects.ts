export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  demo?: string;
  featured: boolean;
  category: string;
  gradient: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: 'cybershield',
    title: 'CyberShield AI',
    description: 'A fully self-contained, real-time cybersecurity analysis terminal',
    longDescription:
      'CyberShield AI is a local-first security dashboard that lets users run live threat analysis across three of the most common digital attack vectors — weak credentials, malicious URLs, and phishing emails — from a single unified interface.',
    tech: ['Python', 'Joblib', 'NLP','scikit learn', 'Streamlit' ],
    github: 'https://github.com/Noel-Ann-Roy/CyberShield-AI',
    featured: true,
    category: 'Security AI',
    gradient: 'from-blue-600/20 to-cyan-600/20',
    icon: '🛡️',
  },
  {
    id: 'earnings-call',
    title: 'AI Earnings Call Analyzer',
    description: 'NLP platform that extracts financial intelligence from earnings call transcripts.',
    longDescription:
      'Processes earnings call transcripts using advanced NLP techniques to extract key financial metrics, sentiment analysis, and executive insights. Helps investors make data-driven decisions.',
    tech: ['Python', 'NLP', 'Transformers', 'BERTopic', 'Streamlit', 'FinBERT','spaCy'],
    github: 'https://github.com/Noel-Ann-Roy/Earnings-Call-Intelligence-Platform',
    featured: true,
    category: 'FinTech AI',
    gradient: 'from-purple-600/20 to-pink-600/20',
    icon: '📊',
  },
  {
    id: 'captchaiq',
    title: 'CaptchaIQ – Adaptive CAPTCHA',
    description: 'AI-inspired adaptive CAPTCHA system that evolves based on user behavior.',
    longDescription:
      'A next-generation CAPTCHA system that uses AI to dynamically adjust challenge difficulty based on user behavior patterns, bot risk scores, and session context — reducing friction for real users while blocking bots.',
    tech: ['React', 'Logic Captcha' ,'Memory Captch', 'Behavioral Analysis'],
    github: 'https://github.com/Noel-Ann-Roy/CaptchaIQ-AI-Inspired-Adaptive-CAPTCHA-System',
    featured: false,
    category: 'Security AI',
    gradient: 'from-green-600/20 to-emerald-600/20',
    icon: '🔐',
  },
  {
    id: 'loreforge',
    title: 'LoreForge',
    description: 'AI-powered world-building and lore generation tool for writers and game designers.',
    longDescription:
      'An intelligent creative assistant that helps writers and game designers build rich, consistent fictional worlds. Generates lore, characters, histories, and interconnected narratives using large language models.',
    tech: ['Python', 'Azure AI','React', 'Node.js', 'Microsoft Foundry'],
    github: 'https://github.com/Noel-Ann-Roy/LoreForge',
    featured: false,
    category: 'Generative AI',
    gradient: 'from-amber-600/20 to-orange-600/20',
    icon: '⚔️',
  },
  {
    id: 'tictactoe',
    title: 'AI Tic Tac Toe',
    description: 'Unbeatable Tic Tac Toe powered by the Minimax algorithm with alpha-beta pruning.',
    longDescription:
      'A classic game reimagined with an AI opponent that uses the Minimax algorithm to play perfectly. Features an interactive UI and difficulty levels.',
    tech: ['JavaScript', 'Minimax','Game AI',],
    github: 'https://github.com/Noel-Ann-Roy/AI-Tic-Tac-Toe-Minimax-Algorithm',
    featured: false,
    category: 'Game AI',
    gradient: 'from-red-600/20 to-rose-600/20',
    icon: '🎮',
  },
  {
    id: 'ai-email',
    title: 'AI Email Generator',
    description: 'Generate professional, tone-matched emails instantly using Google Gemini AI.',
    longDescription:
      'A full-featured email generation tool built with Streamlit and the Gemini 2.0 Flash API. Users select a purpose, tone, language, and length, then describe what they want to say — the AI handles the rest. Features include in-place email refinement via natural language, alternative subject line generation, session history with reload, live word/character stats, and export as .txt or .md. Engineered with a modular architecture separating prompt logic, API calls, and UI state',
    tech: ['Python', 'google-genai', 'Streamlit', 'python-dotenv', 'Prompt Engineering'],
    github: 'https://github.com/Noel-Ann-Roy/AI-Email-Generator',
    featured: false,
    category: 'Generative AI',
    gradient: 'from-indigo-600/20 to-violet-600/20',
    icon: '✉️',
  },
];
