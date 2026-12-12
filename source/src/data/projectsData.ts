export interface ProjectArchitectureNode {
  id: string;
  label: string;
  type: 'client' | 'gateway' | 'model' | 'db' | 'storage' | 'output';
  description: string;
}

export interface ProjectArchitectureEdge {
  from: string;
  to: string;
  protocol: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'GenAI & Agents' | 'Computer Vision & ML' | 'Systems & DevTools' | 'RAG & Retrieval';
  featured: boolean;
  githubUrl: string;
  documentationUrl?: string;
  demoUrl?: string;
  summary: string;
  technicalHighlights: string[];
  techStack: string[];
  aiModel: string;
  architecture: {
    description: string;
    nodes: ProjectArchitectureNode[];
    edges: ProjectArchitectureEdge[];
  };
}

// Selected projects with details kept intentionally close to their repositories.
export const PROJECTS_DATA: Project[] = [
  {
    id: 'realtime-multimodal-app',
    title: 'Multimodal Voice Assistant',
    tagline: 'A text and audio assistant built with Python services',
    category: 'GenAI & Agents',
    featured: true,
    githubUrl: 'https://github.com/kalyan870/realtime-multimodal-app',
    documentationUrl: '/project-docs/multimodal-voice-assistant.pdf',
    summary: 'A learning project that connects a Streamlit interface to a FastAPI service for text or uploaded-audio questions. Optional speech recognition, an LLM provider, and text-to-speech can be configured.',
    technicalHighlights: [
      'Separates the user interface from the FastAPI request handling.',
      'Supports optional speech-to-text, OpenRouter or NVIDIA model access, and generated speech.',
    ],
    techStack: ['Python', 'Streamlit', 'FastAPI', 'Hugging Face', 'OpenRouter'],
    aiModel: 'Provider/model is configurable; see the repository configuration.',
    architecture: {
      description: 'The Streamlit client sends text or an audio upload to FastAPI. Optional speech recognition converts audio to text; a configured LLM generates a reply, and optional text-to-speech returns audio.',
      nodes: [
        { id: 'ui', label: 'Streamlit UI', type: 'client', description: 'Accepts a text prompt or audio upload.' },
        { id: 'api', label: 'FastAPI service', type: 'gateway', description: 'Handles the submitted request.' },
        { id: 'asr', label: 'Speech recognition', type: 'model', description: 'Optional audio-to-text step.' },
        { id: 'llm', label: 'Configured LLM', type: 'model', description: 'Generates a text response using the configured provider.' },
        { id: 'tts', label: 'Text-to-speech', type: 'output', description: 'Optional spoken response.' },
      ],
      edges: [
        { from: 'ui', to: 'api', protocol: 'HTTP request' },
        { from: 'api', to: 'asr', protocol: 'Audio upload (optional)' },
        { from: 'asr', to: 'llm', protocol: 'Recognized text' },
        { from: 'api', to: 'llm', protocol: 'Text prompt' },
        { from: 'llm', to: 'tts', protocol: 'Text reply (optional)' },
      ],
    },
  },
  {
    id: 'interviewiq-ai',
    title: 'InterviewIQ AI',
    tagline: 'A role-based mock interview and practice project',
    category: 'GenAI & Agents',
    featured: true,
    githubUrl: 'https://github.com/kalyan870/interviewiq-ai',
    documentationUrl: '/project-docs/interviewiq-ai.pdf',
    summary: 'A full-stack interview practice application. The repository describes role-specific interview sessions, answer evaluation, adaptive difficulty, and a readiness report.',
    technicalHighlights: [
      'Organizes practice around a selected role and interview questions.',
      'Provides evaluation and a summary to help users review their answers.',
    ],
    techStack: ['TypeScript', 'React', 'Next.js', 'PostgreSQL'],
    aiModel: 'The model/provider is configurable in the application; check repository settings.',
    architecture: {
      description: 'A web client presents the interview flow and exchanges session data with application routes and persistence configured by the project.',
      nodes: [
        { id: 'ui', label: 'Interview interface', type: 'client', description: 'Guides a user through role-based practice.' },
        { id: 'app', label: 'Application logic', type: 'gateway', description: 'Coordinates interview questions and evaluation.' },
        { id: 'model', label: 'Configured model', type: 'model', description: 'Supports AI-generated practice or evaluation where configured.' },
        { id: 'db', label: 'Persistence', type: 'db', description: 'Stores application data when configured.' },
        { id: 'report', label: 'Readiness summary', type: 'output', description: 'Displays a review of the practice session.' },
      ],
      edges: [
        { from: 'ui', to: 'app', protocol: 'Session input' },
        { from: 'app', to: 'model', protocol: 'Configured model request' },
        { from: 'app', to: 'db', protocol: 'Application data (if configured)' },
        { from: 'app', to: 'report', protocol: 'Evaluation result' },
      ],
    },
  },
  {
    id: 'facerecognition-pca-ann',
    title: 'Face Recognition with PCA and ANN',
    tagline: 'A computer-vision learning project using Eigenfaces',
    category: 'Computer Vision & ML',
    featured: true,
    githubUrl: 'https://github.com/kalyan870/FaceRecognition-PCA-ANN',
    documentationUrl: '/project-docs/pca-ann-face-recognition.pdf',
    summary: 'A Python project that explores face-image preprocessing, PCA/Eigenfaces, and neural-network classification, with a Streamlit interface for interacting with the workflow.',
    technicalHighlights: [
      'Uses PCA to project face images into a lower-dimensional feature space.',
      'Connects the extracted features to an ANN classifier and a Streamlit UI.',
    ],
    techStack: ['Python', 'OpenCV', 'NumPy', 'Scikit-learn', 'Streamlit'],
    aiModel: 'Classical machine learning: PCA/Eigenfaces and an ANN classifier.',
    architecture: {
      description: 'Face images are prepared, projected using PCA, then passed to the classifier. The Streamlit interface exposes the project workflow.',
      nodes: [
        { id: 'images', label: 'Face images', type: 'client', description: 'Input images from the project dataset or interface.' },
        { id: 'preprocess', label: 'Preprocessing', type: 'gateway', description: 'Prepares image data for the feature pipeline.' },
        { id: 'pca', label: 'PCA / Eigenfaces', type: 'model', description: 'Projects images into a reduced feature space.' },
        { id: 'ann', label: 'ANN classifier', type: 'model', description: 'Classifies the projected feature data.' },
        { id: 'ui', label: 'Streamlit interface', type: 'output', description: 'Displays the interactive project experience.' },
      ],
      edges: [
        { from: 'images', to: 'preprocess', protocol: 'Image data' },
        { from: 'preprocess', to: 'pca', protocol: 'Prepared image features' },
        { from: 'pca', to: 'ann', protocol: 'Projected features' },
        { from: 'ann', to: 'ui', protocol: 'Prediction output' },
      ],
    },
  },
  {
    id: 'aura-ai-receptionist',
    title: 'AURA AI Receptionist',
    tagline: 'Visitor check-in, appointments, and staff operations in one front-desk app',
    category: 'GenAI & Agents', featured: true,
    githubUrl: 'https://github.com/kalyan870/aura-ai-receptionist',
    documentationUrl: '/project-docs/aura-ai-receptionist.pdf',
    summary: 'A full-stack front-desk platform connecting a visitor kiosk with protected staff and security workspaces. It supports guided check-in, FAQ interaction, host selection, appointment booking, QR badges, and visitor operations.',
    technicalHighlights: ['Server-side appointment conflict checks and visitor workflows.', 'Role-protected staff operations, notifications, and audit-oriented administration.'],
    techStack: ['React', 'Vite', 'Express', 'PostgreSQL', 'JWT', 'Web Speech API'],
    aiModel: 'FAQ and intent layer; browser speech recognition and synthesis are permission and browser dependent.',
    architecture: { description: 'A visitor kiosk and staff workspace use an Express API and PostgreSQL for visitor, appointment, and operational workflows.', nodes: [], edges: [] },
  },
  {
    id: 'nexus-ai-customer-super-chatbot',
    title: 'NEXUS AI Customer Support',
    tagline: 'Multi-persona support conversations with ticket escalation',
    category: 'GenAI & Agents', featured: true,
    githubUrl: 'https://github.com/kalyan870/nexus-ai-customer-super-chatbot',
    documentationUrl: '/project-docs/nexus-ai-customer-support.pdf',
    summary: 'A customer-support application with selectable support personas, contextual conversations, supported order information, feedback, and escalation to a protected agent workspace. Order examples use sample data rather than a live commerce integration.',
    technicalHighlights: ['Routes conversations across support, technical, billing, and sales contexts.', 'Escalates unresolved requests into agent-managed tickets with documented request checks.'],
    techStack: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL'],
    aiModel: 'Configured support model/provider; see repository settings and documentation.',
    architecture: { description: 'The customer chat interface uses application APIs and support context; agents review escalations in a protected workspace.', nodes: [], edges: [] },
  },
  {
    id: 'enterprise-rag-system',
    title: 'Enterprise RAG System',
    tagline: 'Document-grounded answers using hybrid retrieval and citations',
    category: 'RAG & Retrieval', featured: true,
    githubUrl: 'https://github.com/kalyan870/rag-system',
    documentationUrl: '/project-docs/enterprise-rag-system.pdf',
    summary: 'A Streamlit client and FastAPI service for ingesting documents, extracting and chunking text, indexing embeddings in Qdrant, and answering questions with retrieved source context.',
    technicalHighlights: ['Combines semantic retrieval and BM25 with reciprocal-rank fusion.', 'Supports optional reranking and cited responses grounded in retrieved document chunks.'],
    techStack: ['Python', 'Streamlit', 'FastAPI', 'Qdrant', 'BM25', 'Hugging Face'],
    aiModel: 'Embedding and answer-generation providers are configured by the project; optional rerankers are documented.',
    architecture: { description: 'Document ingestion creates indexed chunks; query-time hybrid search and ranking provide context to the answer generator.', nodes: [], edges: [] },
  },
  {
    id: 'local-slm-ollama-lab',
    title: 'Local SLM Ollama Lab',
    tagline: 'A browser dashboard for local Ollama model workflows',
    category: 'Systems & DevTools', featured: true,
    githubUrl: 'https://github.com/kalyan870/local-slm-ollama-lab',
    documentationUrl: '/project-docs/local-slm-ollama-lab.pdf',
    summary: 'A lightweight dashboard that connects to a user-configured Ollama REST API to list local models, run chat or generation, manage model pulls, and run simple browser-side benchmarks. Model weights remain on the Ollama server.',
    technicalHighlights: ['Sends model operations to the configured local Ollama endpoint.', 'Keeps endpoint preference in browser storage and presents basic runtime/benchmark information.'],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Ollama REST API', 'Local LLMs'],
    aiModel: 'Uses models installed on the connected Ollama runtime; no hosted model is implied.',
    architecture: { description: 'Browser UI communicates with the user-selected Ollama server for local inference and model management.', nodes: [], edges: [] },
  },
  {
    id: 'django-fetch-guard',
    title: 'django-fetch-guard',
    tagline: 'Explicit Django ORM relation loading and fetch policies',
    category: 'Systems & DevTools', featured: true,
    githubUrl: 'https://github.com/kalyan870/django-fetch-guard',
    documentationUrl: '/project-docs/django-fetch-guard.pdf',
    summary: 'A forked Django utility for applying explicit queryset fetch policies, batching related-object access, and optionally rejecting access to relations or fields that were not deliberately loaded. Upstream attribution is retained.',
    technicalHighlights: ['Documents fetch_peers(), strict(), normal(), and guard_queryset() policy APIs.', 'Targets clearer ORM data access and fewer accidental lazy-load queries.'],
    techStack: ['Python', 'Django', 'Django REST Framework', 'pytest'],
    aiModel: 'Not applicable; this is a Django ORM utility.',
    architecture: { description: 'Queryset policy helpers guide relation loading and guard model access within Django applications.', nodes: [], edges: [] },
  },
  {
    id: 'ai-automation-agent',
    title: 'AI Automation Agent',
    tagline: 'A browser-based prototype for previewing multi-step workflows',
    category: 'GenAI & Agents', featured: true,
    githubUrl: 'https://github.com/kalyan870/AI-Automation-Agent',
    documentationUrl: 'https://github.com/kalyan870/AI-Automation-Agent/blob/main/README.md',
    summary: 'An interactive frontend prototype for composing sample triggers and actions and previewing response drafts, summaries, and priority suggestions. The repository explicitly describes local-only previews; external AI and service integrations are not connected.',
    technicalHighlights: ['Demonstrates how a multi-step workflow can be organized and reviewed.', 'Keeps activity history in the browser and provides setup guidance for future integrations.'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    aiModel: 'No external AI model is connected in this prototype.',
    architecture: { description: 'A browser-only interface previews sample trigger/action workflows and stores local activity history.', nodes: [], edges: [] },
  },
  {
    id: 'ai-resume-job-matcher',
    title: 'AI Resume + Job Matcher',
    tagline: 'A browser-based resume and job-description comparison tool',
    category: 'Systems & DevTools', featured: true,
    githubUrl: 'https://github.com/kalyan870/AI-Resume-Job-Matcher-System',
    documentationUrl: 'https://github.com/kalyan870/AI-Resume-Job-Matcher-System/blob/main/README.md',
    summary: 'A frontend prototype that compares resume text with a job description, highlights matching and missing skill keywords, and groups the resulting gaps. Its repository describes heuristic keyword matching; it does not claim a validated ATS score or connected AI model.',
    technicalHighlights: ['Accepts pasted resume text or a text file and compares it with sample or custom job descriptions.', 'Reports keyword overlap and categorized matches and gaps.'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    aiModel: 'No AI model is connected; matching is heuristic and browser-based.',
    architecture: { description: 'The browser UI extracts text and computes keyword overlap locally for the displayed match summary.', nodes: [], edges: [] },
  },
  {
    id: 'face-emotion',
    title: 'Face Emotion Analytics',
    tagline: 'Real-time facial landmarks with expression-related analytics',
    category: 'Computer Vision & ML', featured: true,
    githubUrl: 'https://github.com/kalyan870/face-emotion',
    documentationUrl: 'https://github.com/kalyan870/face-emotion/blob/main/README.md',
    summary: 'A computer-vision web application with a webcam interface, MediaPipe face landmarks, blendshape-based expression heuristics, and session analytics. The expression output is a heuristic analysis, not a clinical or validated emotion assessment.',
    technicalHighlights: ['Combines a Next.js and React frontend with a Python FastAPI service.', 'Displays facial landmarks and reports confidence, frame rate, and latency metrics.'],
    techStack: ['Python', 'FastAPI', 'MediaPipe', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    aiModel: 'MediaPipe Face Landmarker with blendshape-based expression heuristics.',
    architecture: { description: 'The browser client captures webcam frames and presents landmark and expression-related analytics from the Python service.', nodes: [], edges: [] },
  },
  {
    id: 'growthcortex',
    title: 'GrowthCortex',
    tagline: 'An AI-assisted workspace for startup growth planning',
    category: 'GenAI & Agents', featured: true,
    githubUrl: 'https://github.com/kalyan870/growthcortex',
    documentationUrl: 'https://github.com/kalyan870/growthcortex/blob/master/README.md',
    summary: 'A startup growth-planning application that organizes analysis, competitor and content review, experiment planning, and decision-support workflows. LinkedIn lists a Next.js and React client connected to a Python FastAPI backend and OpenAI API.',
    technicalHighlights: ['Separates the web interface from Python API and analysis modules.', 'Uses environment-based API configuration for model-connected workflows.'],
    techStack: ['Next.js', 'React', 'Python', 'FastAPI', 'OpenAI API'],
    aiModel: 'OpenAI API integration is listed in the project details; the selected model depends on repository configuration.',
    architecture: { description: 'A web client coordinates startup planning workflows through a Python FastAPI service and configured model API.', nodes: [], edges: [] },
  },
  {
    id: 'jobhunt',
    title: 'JobHunt',
    tagline: 'A responsive interface for discovering job opportunities',
    category: 'Systems & DevTools', featured: true,
    githubUrl: 'https://github.com/kalyan870/jobhunt',
    documentationUrl: 'https://github.com/kalyan870/jobhunt/blob/main/README.md',
    summary: 'A frontend web application for exploring and managing job opportunities, built around a responsive layout and straightforward opportunity discovery flows.',
    technicalHighlights: ['Implements the interface with standard browser technologies.', 'Focuses on responsive presentation and a clear job-browsing experience.'],
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    aiModel: 'Not applicable; this repository is a job-discovery frontend.',
    architecture: { description: 'A responsive browser interface presents job-discovery and management flows.', nodes: [], edges: [] },
  },
];
