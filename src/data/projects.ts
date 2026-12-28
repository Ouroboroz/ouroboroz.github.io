export type ProjectType = 'work' | 'personal' | 'research';

export interface Project {
  title:       string;
  type:        ProjectType;
  status?:     'live' | 'in-progress';
  description: string;
  highlights?: string[]; // exact phrases from description to bold, for skimming
  tags:        string[];
  topTags?:    string[]; // shorter list for the home page; defaults to tags
  link?:       string;
  concepts:    string[];
}

// ── Projects ─────────────────────────────────────────────────────

export const workProjects: Project[] = [
  {
    title: 'AI / ML Systems at RA Capital',
    type: 'work',
    description: 'I design and build production AI systems that transform complex information into actionable insights, including turning unstructured content into something people can search, query and reason over. My work spans knowledge graphs, information extraction, retrieval, agent workflows and event-driven pipelines. I also build tools that make software engineering better, faster and more automated.',
    highlights: ["production AI systems", "search, query and reason over", "make software engineering better, faster and more automated"],
    tags: ['Knowledge Graphs', 'RAG', 'Agentic Systems', 'NLP', 'NER', 'Semantic Search', 'Entity Resolution', 'Event-Driven Systems', 'Distributed Systems', 'Python', 'SQL'],
    topTags: ['Knowledge Graphs', 'RAG', 'Agentic Systems', 'NLP', 'Event-Driven Systems'],
    concepts: ['Graph Reasoning', 'Retrieval & Semantic Search'],
  },
  {
    title: 'Ad-Serving Engine',
    type: 'work',
    description: 'Built a distributed, fault-tolerant ad-serving engine in C# for large-scale, high-throughput campaigns. Designed the infrastructure for managing the lifecycle of campaigns and assets end-to-end, with automated retry mechanisms and cross-team API integration.',
    highlights: ["distributed, fault-tolerant ad-serving engine", "large-scale, high-throughput"],
    tags: ['C#', '.NET', 'Distributed Systems', 'Azure', 'REST APIs'],
    concepts: [],
  },
];

export const personalProjects: Project[] = [
  {
    title: 'RalphGAN',
    type: 'personal',
    description: "A GAN-inspired multi-agent coding loop — a generator against two adversarial agents critiquing PRD adherence and running test cases. Fixes the core weakness of Ralph loops: the agent writing the code shouldn't be the one reviewing it.",
    highlights: ["multi-agent coding loop", "the agent writing the code shouldn't be the one reviewing it"],
    tags: ['Multi-Agent', 'Claude Code', 'Python'],
    concepts: ['Adversarial Feedback Loop', 'Autonomous Agents'],
  },
  {
    title: 'Video Analyzer',
    type: 'personal',
    description: 'Turns a YouTube link or local video into a structured summary — transcript, VLM-generated chapter descriptions, and key frames, with an optional embeddings layer for semantic search over the video content.',
    highlights: ["structured summary", "semantic search over the video content"],
    tags: ['Python', 'Whisper', 'RAG'],
    link: 'https://github.com/Ouroboroz/Video-Analyzer',
    concepts: ['Retrieval & Semantic Search'],
  },
  {
    title: 'Build To Learn',
    type: 'personal',
    description: "A Claude Code skill that turns reading about a concept into building it — Claude scaffolds the boring parts and phases the project, you implement the core idea, and a review loop asks questions only answerable by someone who actually built it.",
    highlights: ["turns reading about a concept into building it"],
    tags: ['Claude Code', 'Bash', 'Python'],
    link: 'https://github.com/Ouroboroz/build_to_learn',
    concepts: [],
  },
  {
    title: 'KoL Arbitrage',
    type: 'personal',
    description: 'Scans Kingdom of Loathing crafting recipes against live mall prices to find arbitrage opportunities, recursively pricing the cheapest craft path over an item/recipe graph and verifying margins against real order-book depth before flagging a trade.',
    highlights: ["find arbitrage opportunities", "real order-book depth"],
    tags: ['Python', 'DuckDB', 'GraphQL', 'Streamlit'],
    link: 'https://github.com/Ouroboroz/KOL-Scripting',
    concepts: ['Graph Reasoning'],
  },
  {
    title: 'Novel Scraper',
    type: 'personal',
    status: 'in-progress',
    description: 'Scrapes webnovel aggregator sites chapter-by-chapter and assembles a clean, Kindle-ready EPUB with a working table of contents. Generalized from a single-site script into a pluggable per-site config system, with a 160-test mock suite, scheduled update-checking, and auto-email-to-Kindle delivery.',
    highlights: ["clean, Kindle-ready EPUB", "160-test mock suite"],
    tags: ['Python', 'Web Scraping'],
    link: 'https://github.com/Ouroboroz/webscraper-to-epub',
    concepts: [],
  },
  {
    title: 'Zillow Extension',
    type: 'personal',
    description: 'Chrome extension that overlays Zillow listings with transit commute times, nearest MBTA stop per line, and nearby grocery stores, so you can evaluate a property without switching tabs.',
    highlights: ["transit commute times", "without switching tabs"],
    tags: ['JavaScript', 'Chrome Extension', 'Google Maps API'],
    link: 'https://github.com/Ouroboroz/Zillow-Enricher',
    concepts: [],
  },
];

export const researchProjects: Project[] = [
  {
    title: 'Out-of-Domain Generalization',
    type: 'research',
    description: "Master's thesis at MIT in collaboration with IBM Research. Shows that retraining only a model's final layer on a small set of selected examples can significantly improve performance on data from unfamiliar domains.",
    highlights: ["retraining only a model's final layer", "significantly improve performance"],
    tags: ['Machine Learning', 'Computer Vision', 'Domain Generalization', 'Transfer Learning', 'PyTorch'],
    link: '/pdf/mit_thesis.pdf',
    concepts: ['Out-of-Domain Generalization'],
  },
];

// ── Skills ───────────────────────────────────────────────────────

export const skills = {
  core: [
    { name: 'Machine Learning',                tools: ['PyTorch', 'scikit-learn', 'Weights & Biases', 'Supervised · Unsupervised', 'Model Evaluation'] },
    { name: 'Fine-Tuning & Transfer Learning', tools: ['Hugging Face', 'LoRA / PEFT', 'Embedding Fine-Tuning', 'Distillation', 'Self-Hosted Models', 'Domain Adaptation'] },
    { name: 'NLP & Information Extraction',    tools: ['spaCy', 'GLiNER', 'Unstructured Text Pipelines'] },
    { name: 'Knowledge Graphs',                tools: ['Neo4j', 'Graph Reasoning', 'Entity Resolution & Linking'] },
    { name: 'RAG Pipelines',                   tools: ['LlamaIndex', 'Vector Search', 'Hybrid Search & Reranking', 'Retrieval Strategies'] },
    { name: 'Dynamic Agent Systems',           tools: ['LlamaIndex', 'OpenAI API', 'Claude API', 'MCP Servers & Tools', 'LLM Evaluation', 'Structured Outputs', 'Tool Use & Routing', 'Multi-Step Reasoning'] },
  ],
  languages:   ['Python', 'SQL', 'Cypher', 'C#', 'TypeScript', 'JavaScript'],
  models:      ['BERT', 'RoBERTa', 'LLaMA', 'BGE-EN (Embeddings)', 'Random Forests', 'XGBoost'],
  softwareEng: ['Distributed Systems', 'System Design', 'REST APIs', 'FastAPI', 'GitHub Actions', 'Git · CI/CD'],
  data:        ['Postgres', 'pgvector', 'Qdrant', 'Redis', 'Apache Spark', 'Kafka', 'Databricks', 'Sentence Transformers'],
  infra:       ['AWS', 'Azure', 'Docker', 'Terraform', 'Ray · Anyscale', 'OpenTelemetry', 'Grafana', 'Loki', 'Datadog'],
};

// ── KG metadata ──────────────────────────────────────────────────

// Tag category → used to color-code chips on the /projects page (ProjectCard + tag filter)
// AND the knowledge graph (technology/category node color). One taxonomy, everywhere.
// Tags not listed here fall back to 'technique'.
export type TagCategory = 'language' | 'framework' | 'model' | 'infra' | 'technique';

// Display order for categories (tag-filter grouping, KG legend) — most distinctive first.
export const categoryOrder: TagCategory[] = ['model', 'language', 'framework', 'infra', 'technique'];

export const categoryLabel: Record<TagCategory, string> = {
  model:     'Model / AI',
  language:  'Language',
  framework: 'Framework',
  infra:     'Infra & Data',
  technique: 'Technique',
};

export const tagCategory: Record<string, TagCategory> = {
  // Languages
  'Python':                'language',
  'C#':                    'language',
  'TypeScript':             'language',
  'JavaScript':            'language',
  'Bash':                  'language',
  'SQL':                   'language',
  'Cypher':                'language',
  // Frameworks / platforms / protocols
  'LlamaIndex':            'framework',
  'PyTorch':               'framework',
  'Hugging Face':          'framework',
  'FastAPI':               'framework',
  'MCP Servers & Tools':   'framework',
  'scikit-learn':          'framework',
  'Weights & Biases':      'framework',
  'OpenAI API':            'framework',
  'Claude API':            'framework',
  'spaCy':                 'framework',
  'Sentence Transformers': 'framework',
  'LoRA / PEFT':           'framework',
  'Electron':              'framework',
  '.NET':                  'framework',
  'Streamlit':             'framework',
  'GraphQL':               'framework',
  'MCP':                   'framework',
  'Chrome Extension':      'framework',
  'Claude Code':           'framework',
  'Google Maps API':       'framework',
  // Models / AI techniques
  'NER':                   'model',
  'Neural Networks':       'model',
  'Whisper':               'model',
  'RAG':                   'model',
  'Multi-Agent':           'model',
  'Agentic Systems':       'model',
  'Machine Learning':      'model',
  'Computer Vision':       'model',
  'Domain Generalization': 'model',
  'Transfer Learning':     'model',
  'NLP':                   'model',
  'Fine-Tuning':           'model',
  'Embedding Fine-Tuning': 'model',
  'LLM Evaluation':        'model',
  'Hybrid Search & Reranking': 'model',
  'Entity Resolution & Linking': 'model',
  'Model Evaluation':      'model',
  'GLiNER':                'model',
  'Knowledge Graphs':      'model',
  'Semantic Search':       'model',
  // Infra & data stores
  'Neo4j':                 'infra',
  'Kafka':                 'infra',
  'Anyscale':              'infra',
  'AWS':                   'infra',
  'Azure':                 'infra',
  'Qdrant':                'infra',
  'DuckDB':                'infra',
  'Spark':                 'infra',
  'Apache Spark':          'infra',
  'Databricks':            'infra',
  'Postgres':              'infra',
  'pgvector':              'infra',
  'Redis':                 'infra',
  'Terraform':             'infra',
  'GitHub Actions':        'infra',
  'Datadog':               'infra',
  'OpenTelemetry':         'infra',
  'Grafana':               'infra',
  'Loki':                  'infra',
  'Docker':                'infra',
  'Ray · Anyscale':        'infra',
  // Techniques / concepts
  'Distributed Systems':   'technique',
  'REST APIs':             'technique',
  'AST':                   'technique',
  'Entity Resolution':     'model',
  'Event-Driven Systems':  'technique',
  'Web Scraping':          'technique',
};

// Maps a tag category to the chip CSS variant that colors it.
const chipClassByCategory: Record<TagCategory, string> = {
  language:  'chip-skill',
  framework: 'chip-framework',
  model:     'chip-model',
  infra:     'chip-infra',
  technique: 'chip-tool',
};

export const tagChipClass = (tag: string): string =>
  chipClassByCategory[tagCategory[tag]] || 'chip-tool';

// Directed edges between project nodes (inter-project relationships).
export const interProjectEdges: Array<{ from: string; to: string; label: string; note?: string }> = [];

// What Kevin is currently exploring (attached to the Kevin root node).
export interface ExploringItem { label: string; description: string; }
export const exploring: ExploringItem[] = [
  { label: 'Pretraining Techniques (Small LLMs)', description: 'Efficient pretraining strategies for sub-7B parameter models.' },
  { label: 'Domain-Agnostic NER',                description: 'NER systems that generalize across domains without domain-specific training data.' },
  { label: 'Obsidian',                           description: 'Personal knowledge management and second brain tooling.' },
  { label: 'LLM Wiki',                           description: 'Building a structured knowledge base around LLM research and techniques.' },
];

// Short descriptions for concept nodes (shown in tooltips).
export const conceptDescriptions: Record<string, string> = {
  'Autonomous Agents':          'Systems that plan and act across multiple steps without per-step human input.',
  'Adversarial Feedback Loop':  'Using opposing agents to critique and improve generated output.',
  'Graph Reasoning':            'Traversing and inferring knowledge from graph-structured data.',
  'Retrieval & Semantic Search':'Finding relevant content via embedding similarity over a vector store.',
  'Out-of-Domain Generalization':'Adapting models to distributions not seen during training.',
};
