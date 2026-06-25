// export interface Skill {
//   name: string;
//   level: number; // 0-100
// }

// export interface SkillCategory {
//   category: string;
//   icon: string;
//   color: string;
//   skills: Skill[];
// }

// export const skillCategories: SkillCategory[] = [
//   {
//     category: 'Languages',
//     icon: '💻',
//     color: 'from-blue-500 to-cyan-500',
//     skills: [
//       { name: 'Python', level: 90 },
//       { name: 'JavaScript', level: 75 },
//       { name: 'TypeScript', level: 65 },
//       { name: 'Java', level: 70 },
//       { name: 'C/C++', level: 65 },
//       { name: 'SQL', level: 72 },
//     ],
//   },
//   {
//     category: 'AI / ML',
//     icon: '🧠',
//     color: 'from-purple-500 to-pink-500',
//     skills: [
//       { name: 'Machine Learning', level: 85 },
//       { name: 'Deep Learning', level: 78 },
//       { name: 'NLP', level: 82 },
//       { name: 'Computer Vision', level: 72 },
//       { name: 'Transformers / LLMs', level: 75 },
//       { name: 'Prompt Engineering', level: 80 },
//     ],
//   },
//   {
//     category: 'Frameworks',
//     icon: '⚡',
//     color: 'from-green-500 to-emerald-500',
//     skills: [
//       { name: 'TensorFlow', level: 78 },
//       { name: 'PyTorch', level: 72 },
//       { name: 'Scikit-Learn', level: 85 },
//       { name: 'React', level: 70 },
//       { name: 'FastAPI / Flask', level: 75 },
//       { name: 'Streamlit', level: 80 },
//     ],
//   },
//   {
//     category: 'Tools',
//     icon: '🛠️',
//     color: 'from-amber-500 to-orange-500',
//     skills: [
//       { name: 'Git / GitHub', level: 85 },
//       { name: 'Jupyter Notebook', level: 90 },
//       { name: 'Docker', level: 60 },
//       { name: 'VS Code', level: 90 },
//       { name: 'Hugging Face', level: 75 },
//       { name: 'Postman', level: 70 },
//     ],
//   },
//   {
//     category: 'Cloud',
//     icon: '☁️',
//     color: 'from-cyan-500 to-blue-500',
//     skills: [
//       { name: 'Azure AI Services', level: 78 },
//       { name: 'Google Cloud', level: 72 },
//       { name: 'Azure ML', level: 70 },
//       { name: 'Microsoft Foundry', level: 68 },
//       { name: 'Vercel', level: 75 },
//       { name: 'Firebase', level: 65 },
//     ],
//   },
// ];


export interface Skill {
  name: string;
  icon: string; // emoji or short label
}

export interface SkillCategory {
  category: string;
  icon: string;
  color: string;
  borderColor: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    icon: '💻',
    color: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500/20 hover:border-blue-500/50',
    skills: [
      { name: 'Python', icon: '🐍' },
      { name: 'JavaScript', icon: 'JS' },
      { name: 'TypeScript', icon: 'TS' },
      { name: 'Java', icon: '☕' },
      { name: 'C / C++', icon: 'C++' },
      { name: 'SQL', icon: '🗄️' },
    ],
  },
  {
    category: 'AI / ML',
    icon: '🧠',
    color: 'from-purple-500 to-pink-500',
    borderColor: 'border-purple-500/20 hover:border-purple-500/50',
    skills: [
      { name: 'Machine Learning', icon: '📈' },
      { name: 'Deep Learning', icon: '🔗' },
      { name: 'NLP', icon: '💬' },
      { name: 'Computer Vision', icon: '👁️' },
      { name: 'LLMs', icon: '🤖' },
      { name: 'Prompt Engineering', icon: '✍️' },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    icon: '⚡',
    color: 'from-green-500 to-emerald-500',
    borderColor: 'border-green-500/20 hover:border-green-500/50',
    skills: [
      { name: 'TensorFlow', icon: '🔶' },
      { name: 'PyTorch', icon: '🔥' },
      { name: 'Scikit-Learn', icon: '🔬' },
      { name: 'Hugging Face', icon: '🤗' },
      { name: 'FastAPI / Flask', icon: '⚗️' },
      { name: 'Streamlit', icon: '🌊' },
      { name: 'React', icon: '⚛️' },
      { name: 'Pandas / NumPy', icon: '🐼' },
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    color: 'from-amber-500 to-orange-500',
    borderColor: 'border-amber-500/20 hover:border-amber-500/50',
    skills: [
      { name: 'Git / GitHub', icon: '🐙' },
      { name: 'VS Code', icon: '💙' },
      { name: 'Linux', icon: '🐧' },
      { name: 'Vercel', icon: '▲' },
    ],
  },
  {
    category: 'Cloud & AI Services',
    icon: '☁️',
    color: 'from-cyan-500 to-blue-500',
    borderColor: 'border-cyan-500/20 hover:border-cyan-500/50',
    skills: [
      { name: 'Azure AI Services', icon: '🔷' },
      { name: 'Azure ML', icon: '🔵' },
      { name: 'Microsoft Foundry', icon: 'M' },
      { name: 'Google Cloud AI', icon: '🌐' },
      { name: 'Firebase', icon: '🔥' },
    ],
  },
];
