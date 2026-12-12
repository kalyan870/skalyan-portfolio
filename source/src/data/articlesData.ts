export interface Article {
  id: string;
  title: string;
  slug: string;
  url: string;
  publishDate?: string;
  readTime?: string;
  summary: string;
  tags: string[];
  keyTakeaways: string[];
}

export const ARTICLES_DATA: Article[] = [
  {
    id: 'how-llm-works',
    title: 'HOW LLM WORKS: Demystifying Transformer Weights, Attention, and Next-Token Probabilities',
    slug: 'how-llm-works',
    url: 'https://saragadamkalyan.substack.com/p/how-llm-works',
    summary: 'An introduction to how transformer language models use learned parameters and attention to generate the next token.',
    tags: ['LLM Internals', 'Transformers', 'Self-Attention', 'Deep Learning'],
    keyTakeaways: [
      'What transformer weights represent.',
      'How attention contributes to language-model predictions.',
      'How a model generates a response one token at a time.',
    ]
  }
];
