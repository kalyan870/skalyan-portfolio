export type SkillStatus = 'Applied' | 'Exploring';
export interface SkillItem { name: string; status: SkillStatus; focus?: string; highlight?: string; }
export interface SkillCategory { id: string; title: string; subtitle: string; iconName: string; skills: SkillItem[]; }

const used = (names: string[]): SkillItem[] => names.map((name) => ({ name, status: 'Applied' }));
const exploring = (names: string[]): SkillItem[] => names.map((name) => ({ name, status: 'Exploring' }));

// Only technologies and practices evidenced by the linked repositories or LinkedIn project details are listed.
export const SKILLS_DATA: SkillCategory[] = [
  { id: 'ai-llm', title: 'AI / LLM', subtitle: 'Used in the RAG, chatbot, interview, voice, and local-model projects', iconName: 'BrainCircuit', skills: [
    ...used(['LLM API Integration', 'Retrieval-Augmented Generation (RAG)', 'Embeddings', 'Vector Search', 'Hybrid Retrieval', 'BM25', 'Reciprocal Rank Fusion', 'Reranking', 'Document-grounded Answers', 'AI Chatbot Workflows', 'Speech Recognition', 'Text-to-Speech', 'Ollama Local Models']),
  ]},
  { id: 'llmops', title: 'LLM Ops', subtitle: 'Model configuration and runtime practices documented in project code', iconName: 'CloudCog', skills: [
    ...used(['Local LLM Deployment with Ollama', 'OpenRouter API Integration', 'NVIDIA Model API Integration', 'Hugging Face Inference API', 'Configurable Model Providers', 'RAG Evaluation Endpoint', 'Docker Compose']),
    ...exploring(['LLM Observability']),
  ]},
  { id: 'languages', title: 'Languages', subtitle: 'Languages and markup used by the linked project repositories', iconName: 'Code', skills: [
    ...used(['Python', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SQL']),
  ]},
  { id: 'frontend', title: 'Frontend', subtitle: 'Interfaces and user flows implemented in the project repositories', iconName: 'PanelsTopLeft', skills: [
    ...used(['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Streamlit', 'Responsive Web Interfaces', 'Web Speech API', 'Anime.js']),
  ]},
  { id: 'backend', title: 'Backend', subtitle: 'APIs, authentication, validation, and server workflows in project code', iconName: 'Server', skills: [
    ...used(['Node.js', 'Express.js', 'FastAPI', 'Django', 'REST APIs', 'JWT Authentication', 'Role-Based Access Control (RBAC)', 'Zod Validation', 'Helmet Security Headers', 'Rate Limiting', 'CORS']),
  ]},
  { id: 'databases', title: 'Databases', subtitle: 'Persistence and retrieval stores present in project repositories', iconName: 'Database', skills: [
    ...used(['PostgreSQL', 'Neon PostgreSQL', 'Supabase PostgreSQL', 'Qdrant', 'SQL Schema Design']),
  ]},
  { id: 'devops', title: 'DevOps', subtitle: 'Development and deployment tools used by the linked projects', iconName: 'Cloud', skills: [
    ...used(['Git', 'GitHub', 'Docker Compose', 'Vercel', 'Hugging Face Spaces', 'Environment-based Configuration']),
  ]},
  { id: 'vision-ml', title: 'Vision / ML', subtitle: 'Computer-vision workflows in face-recognition and expression projects', iconName: 'ScanFace', skills: [
    ...used(['Computer Vision', 'OpenCV', 'MediaPipe', 'NumPy', 'scikit-learn', 'Principal Component Analysis (PCA)', 'Eigenfaces', 'Artificial Neural Networks (ANN)', 'MLPClassifier', 'Image Preprocessing']),
  ]},
];
