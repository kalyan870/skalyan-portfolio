# Featured Projects

The live portfolio currently presents 13 project cards. This repository provides technical PDFs and detailed notes for eight selected projects; the summaries below cover each project's problem, documented approach, real-world relevance, and constraints. Project links point to their source repositories.

## AURA AI Receptionist

- **Problem:** Make visitor arrival, host notification, and appointment handling easier to coordinate at a front desk.
- **Implementation:** A React/Vite kiosk and protected staff workspace backed by Express and PostgreSQL. The documented workflows include FAQ/intent responses, visitor check-in, host selection, appointment conflict checks, QR badges, notifications, check-out, and audit history. Browser speech features depend on browser support and microphone permission.
- **Real-world relevance:** Office reception and visitor-management workflows can benefit from a clear self-service check-in and staff follow-up queue.
- **Scope:** Described as an application project; this repository does not claim production adoption or a live enterprise integration.
- **Links:** [Source](https://github.com/kalyan870/aura-ai-receptionist) · [Technical PDF](../project-docs/aura-ai-receptionist.pdf)

## NEXUS AI Customer Support

- **Problem:** Organize customer conversations by support context and make unresolved requests easier to hand off to a human agent.
- **Implementation:** A TypeScript/React client and Node.js service with selectable support personas, contextual sessions, supported order information, feedback, ticket escalation, and a protected agent workspace. The project documents request checks for selected risky input patterns.
- **Real-world relevance:** Customer-support teams need consistent triage, context retention, and escalation paths when automation cannot resolve a request.
- **Scope:** Order examples use sample data, not a live commerce integration. Pattern checks are defense-in-depth, not a complete security guarantee.
- **Links:** [Source](https://github.com/kalyan870/nexus-ai-customer-super-chatbot) · [Technical PDF](../project-docs/nexus-ai-customer-support.pdf)

## Enterprise RAG System

- **Problem:** Answer questions against uploaded documents and retain links to the supporting passages.
- **Implementation:** A Streamlit client and FastAPI service ingest documents, extract and chunk text, create embeddings, and store vectors in Qdrant. Semantic results and BM25 keyword search are combined with reciprocal-rank fusion; optional reranking can refine retrieval before answer generation.
- **Real-world relevance:** Document-grounded retrieval can help users search internal policies, manuals, and knowledge collections without relying on an unconstrained model response.
- **Scope:** Providers and local services must be configured. Retrieved citations help trace answers to source material but do not guarantee factual correctness.
- **Links:** [Source](https://github.com/kalyan870/rag-system) · [Technical PDF](../project-docs/enterprise-rag-system.pdf)

## InterviewIQ AI

- **Problem:** Give interview candidates a repeatable way to practise role-specific questions and review structured feedback.
- **Implementation:** A Next.js frontend with a FastAPI backend. The documented flow supports role and mode selection, answer evaluation across correctness, relevance, completeness, clarity, and technical depth, and resume context from PDFs. A deterministic fallback is available when a model provider is not configured.
- **Real-world relevance:** Candidates can use structured practice and feedback to identify topics to revisit before an interview.
- **Scope:** Model-backed evaluation depends on provider configuration; automated scores are practice feedback, not an authoritative hiring assessment.
- **Links:** [Source](https://github.com/kalyan870/interviewiq-ai) · [Technical PDF](../project-docs/interviewiq-ai.pdf)

## Multimodal Voice Assistant

- **Problem:** Connect text and uploaded-audio prompts to a configurable assistant workflow.
- **Implementation:** A Streamlit interface sends requests to FastAPI. Optional speech recognition transcribes audio, a configured OpenRouter or NVIDIA-compatible endpoint generates a response, and optional text-to-speech returns audio.
- **Real-world relevance:** A voice interface can make information tools easier to use when typing is inconvenient or when spoken input is preferred.
- **Scope:** The documented flow is synchronous request/response; it does not claim continuous live conversation or token streaming. Speech and model providers require configuration.
- **Links:** [Source](https://github.com/kalyan870/realtime-multimodal-app) · [Technical PDF](../project-docs/multimodal-voice-assistant.pdf)

## Local SLM Ollama Lab

- **Problem:** Make local language-model experimentation and model management easier to inspect through a browser interface.
- **Implementation:** A lightweight dashboard calls a configured Ollama REST API to list models, run chat or generation requests, pull or remove models, and measure simple browser-side request timings.
- **Real-world relevance:** Local inference can support offline experimentation and keep model execution on a machine or server controlled by the developer.
- **Scope:** Ollama hosts the model weights and performs inference. A hosted dashboard cannot reach a visitor's `localhost` automatically; the Ollama endpoint and browser-origin access must be configured.
- **Links:** [Source](https://github.com/kalyan870/local-slm-ollama-lab) · [Technical PDF](../project-docs/local-slm-ollama-lab.pdf)

## Face Recognition with PCA and ANN

- **Problem:** Explore a classical computer-vision pipeline for face-image classification.
- **Implementation:** Python preprocessing projects face images into a lower-dimensional PCA/Eigenfaces feature space, then an ANN/MLP classifier predicts an identity. The project includes training/evaluation paths and a Streamlit demonstration interface.
- **Real-world relevance:** The project demonstrates dimensionality reduction and classification concepts that are useful for learning computer vision pipelines.
- **Scope:** This is a learning prototype, not an identity-verification service. The repository documents separate root and `src/` pipelines; their data preparation and model artifacts must not be mixed. Face data should only be used with consent and handled securely.
- **Links:** [Source](https://github.com/kalyan870/FaceRecognition-PCA-ANN) · [Technical PDF](../project-docs/pca-ann-face-recognition.pdf)

## django-fetch-guard

- **Problem:** Make Django ORM relation-loading expectations more explicit and reveal accidental lazy-load behavior.
- **Implementation:** A Django utility documents queryset fetch policies including `fetch_peers()`, `strict()`, and `normal()`, with optional Django REST Framework integration and pytest support.
- **Real-world relevance:** Explicit fetch behavior can help teams reason about query counts and reduce accidental N+1 database access in application code.
- **Scope:** This is a forked project; retain upstream attribution and follow the upstream license and contribution terms. Compatibility behavior varies by Django version as documented in the repository.
- **Links:** [Source](https://github.com/kalyan870/django-fetch-guard) · [Technical PDF](../project-docs/django-fetch-guard.pdf)
