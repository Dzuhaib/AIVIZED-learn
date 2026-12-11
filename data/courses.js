'use strict';

/**
 * Central course catalogue.
 * Add a new course by appending an object here — the site build will
 * generate a listing card, homepage entry (if featured) and a dedicated
 * /courses/<slug>/ page automatically.
 */

const courses = [
  {
    title: 'AI Automation Fundamentals',
    slug: 'ai-automation-fundamentals',
    comingSoon: true,
    code: 'AIA-101',
    category: 'AI Automation',
    level: 'Beginner',
    duration: '6 weeks',
    price: 3000,
    originalPrice: 5000,
    featured: true,
    image: '/images/covers/ai-automation-fundamentals.svg',
    shortDescription:
      'Learn what AI automation is, how it works, and how to build your first working automation — step by step, no coding needed.',
    description: [
      'This course gives you a complete, practical grounding in AI automation. You will start with the core concepts — what automation actually is, how AI models fit into a workflow, and where the biggest opportunities lie for individuals and teams — before moving on to hands-on building.',
      'Every module ends with a working project. By the final week you will have designed, built and tested a small automation system of your own: one that collects information, processes it with AI and delivers a useful result without manual effort.',
      'No programming experience is required. We use visual, no-code friendly tools throughout, and explain the underlying logic clearly so you can confidently progress to more advanced courses afterwards.'
    ],
    outcomes: [
      'Explain how AI models, prompts and automation platforms work together',
      'Identify high-value automation opportunities in everyday workflows',
      'Build end-to-end automations using leading no-code platforms',
      'Design reliable data flows between apps, sheets and AI tools',
      'Test, debug and document automations so they run unattended',
      'Evaluate which tasks should be automated — and which should not'
    ],
    curriculum: [
      {
        title: 'Foundations of AI Automation',
        description: 'Core concepts, the automation landscape, and how AI changed what is possible.',
        lessons: [
          'What automation really means in the age of AI',
          'Anatomy of an automation: triggers, actions and logic',
          'Where AI adds value — and where it does not',
          'Tour of the major automation platforms'
        ]
      },
      {
        title: 'Mapping Your First Workflow',
        description: 'Turn a real, repetitive task into a structured automation blueprint.',
        lessons: [
          'Auditing your tasks to find automation candidates',
          'Documenting triggers, inputs, decisions and outputs',
          'Choosing the right tools for each step',
          'Workshop: building your workflow blueprint'
        ]
      },
      {
        title: 'Building with No-Code Tools',
        description: 'Hands-on construction of your first multi-step automation.',
        lessons: [
          'Connectors, webhooks and app integrations explained',
          'Structuring data as it moves between services',
          'Adding AI steps: summarise, extract, classify, generate',
          'Project: your first end-to-end automation'
        ]
      },
      {
        title: 'Reliability, Testing & Error Handling',
        description: 'Make automations that survive real-world conditions.',
        lessons: [
          'Common failure points and how to prevent them',
          'Retries, fallbacks and validation steps',
          'Testing strategies before going live',
          'Project: hardening your automation'
        ]
      },
      {
        title: 'Monitoring, Handoff & Next Steps',
        description: 'Keep workflows running and plan your learning path forward.',
        lessons: [
          'Setting up notifications and basic monitoring',
          'Writing documentation others can follow',
          'When to revisit and improve an automation',
          'Final project: a complete, documented automation system'
        ]
      }
    ],
    audience: [
      'Complete beginners who want a structured entry into AI automation',
      'Professionals who repeat manual tasks and want them handled automatically',
      'Team leads evaluating automation for their department',
      'Founders and freelancers looking to save hours every week'
    ],
    prerequisites: [
      'No coding experience required',
      'A computer with a modern web browser',
      'Willingness to create accounts on the free tiers of automation tools'
    ],
    benefits: [
      { title: 'A working automation portfolio', text: 'Finish with documented, functional workflows you can show or reuse immediately.' },
      { title: 'Clear conceptual foundation', text: 'Understand the logic behind automation, so new tools stop feeling intimidating.' },
      { title: 'A path to advanced study', text: 'Everything here prepares you for our n8n, Python and AI agent courses.' },
      { title: 'Hours saved every week', text: 'Apply the method to your own tasks from module two onwards.' }
    ],
    faqs: [
      {
        question: 'Do I need any programming experience?',
        answer: 'No. This course is designed for complete beginners. We use visual, no-code tools and explain every concept from first principles.'
      },
      {
        question: 'How do the live classes and lessons work?',
        answer: 'You get live classes on Zoom and Google Meet plus access to all lessons and future updates of this course, so you can learn at your own pace and ask questions live.'
      },
      {
        question: 'What tools will I need?',
        answer: 'A computer with a web browser and free accounts on the automation platforms we use. Every paid tool we reference has a free tier sufficient for completing the course.'
      },
      {
        question: 'How much time should I set aside each week?',
        answer: 'Around 3–5 hours per week is enough to finish comfortably in six weeks, including the hands-on projects.'
      },
      {
        question: 'How do I enrol or ask questions before joining?',
        answer: 'Click any WhatsApp button on this page to message us directly. We will answer your questions and guide you through enrolment personally.'
      }
    ],
    meta: {
      title: 'AI Automation Fundamentals — Beginner Course | AIVIZED Learn',
      description:
        'A simple 6-week beginner course in AI automation. Build your first working workflows with no-code tools. Live classes on Zoom and Google Meet, enrol on WhatsApp.'
    }
  },

  {
    title: 'n8n Automation Masterclass',
    slug: 'n8n-automation-masterclass',
    comingSoon: true,
    code: 'AIA-102',
    category: 'AI Automation',
    level: 'Intermediate',
    duration: '8 weeks',
    price: 3000,
    originalPrice: 5000,
    featured: true,
    image: '/images/covers/n8n-automation-masterclass.svg',
    shortDescription:
      'Go from beginner to confident n8n builder. Create reliable automations you can use at work or sell to clients.',
    description: [
      'n8n sits in a category of its own: it is open-source, self-hostable, and flexible enough to handle workflows that purely no-code tools cannot. This masterclass takes you from confident beginner to someone who can architect serious automations.',
      'You will work through real scenarios — lead processing, content pipelines, internal tools, AI-assisted research — and learn the patterns professional automation builders use: error workflows, sub-workflows, data transformation, credentials management and versioning.',
      'By the end of the course you will have built a portfolio of production-ready workflows and the judgement to know how to structure the next one.'
    ],
    outcomes: [
      'Architect complex, multi-branch n8n workflows with confidence',
      'Transform and reshape data using expressions and code nodes',
      'Integrate OpenAI and other LLM APIs directly into workflows',
      'Implement error handling, logging and retry patterns',
      'Self-host n8n and manage credentials securely',
      'Deploy workflows that run reliably without supervision'
    ],
    curriculum: [
      {
        title: 'n8n Foundations & Setup',
        description: 'Get n8n running and understand its core mental model.',
        lessons: [
          'Cloud vs. self-hosted: choosing your setup',
          'Anatomy of a workflow: nodes, triggers and executions',
          'Credentials, connections and security basics',
          'Your first trigger-driven workflow'
        ]
      },
      {
        title: 'Data Flow & Expressions',
        description: 'Master how data moves through a workflow — the key to real power.',
        lessons: [
          'JSON structures and how n8n passes data',
          'Expressions, filters and item pairing',
          'The Code node for transformations n8n cannot do natively',
          'Practice: cleaning and routing messy data'
        ]
      },
      {
        title: 'Branching, Logic & Sub-Workflows',
        description: 'Build workflows that make decisions and stay maintainable.',
        lessons: [
          'Switch, IF and merge patterns',
          'Loops and batch processing',
          'Extracting reusable logic into sub-workflows',
          'Project: a multi-branch decision engine'
        ]
      },
      {
        title: 'AI Nodes & LLM Integration',
        description: 'Put language models to work inside your automations.',
        lessons: [
          'OpenAI node patterns: classify, extract, generate',
          'Structured output and JSON schema techniques',
          'Prompt templates stored and versioned properly',
          'Project: an AI-powered content processing pipeline'
        ]
      },
      {
        title: 'Error Handling & Reliability',
        description: 'Design workflows that fail gracefully and recover automatically.',
        lessons: [
          'Error workflows and alerting',
          'Retries, timeouts and idempotency',
          'Validation gates before side effects',
          'Project: a fault-tolerant data synchronisation'
        ]
      },
      {
        title: 'Webhooks, APIs & External Services',
        description: 'Connect n8n to the wider software ecosystem.',
        lessons: [
          'Triggering workflows from any app with webhooks',
          'Calling and parsing REST APIs',
          'Authentication patterns: keys, OAuth and headers',
          'Project: a custom API integration'
        ]
      },
      {
        title: 'Performance, Hosting & Maintenance',
        description: 'Run n8n in production with confidence.',
        lessons: [
          'Self-hosting options and resource planning',
          'Queue mode and scaling execution',
          'Version control for workflows',
          'Monitoring executions and cleaning up failures'
        ]
      },
      {
        title: 'Capstone: Production Workflow System',
        description: 'Design and ship a complete, documented automation system.',
        lessons: [
          'Scoping a real-world system end to end',
          'Building, testing and documenting',
          'Security and credentials review',
          'Final review and presentation'
        ]
      }
    ],
    audience: [
      'Beginners who have completed AI Automation Fundamentals (or have equivalent experience)',
      'Technical professionals who want a serious automation tool beyond Zapier',
      'Developers adding visual automation to their skill set',
      'Agencies building automations for clients'
    ],
    prerequisites: [
      'Comfort with basic automation concepts (triggers, actions, data flow)',
      'Prior experience with any automation platform is helpful but not required',
      'Ability to read and write structured JSON data'
    ],
    benefits: [
      { title: 'Production-grade skills', text: 'Learn the patterns used to run automations that businesses depend on daily.' },
      { title: 'A valuable, rare skill set', text: 'n8n expertise is in high demand and short supply across agencies and teams.' },
      { title: 'Full technical control', text: 'Self-hosting and code nodes mean no tool can limit what you build.' },
      { title: 'Portfolio of real workflows', text: 'Eight documented projects you can adapt for work or clients.' }
    ],
    faqs: [
      {
        question: 'Is n8n free to use?',
        answer: 'Yes. n8n has a fair-code licence with a generous cloud free tier and unlimited free self-hosting, so you can complete the entire course without paying for software.'
      },
      {
        question: 'Do I need to know how to code?',
        answer: 'You do not need to be a developer, but comfort with JSON and a willingness to use the Code node (JavaScript) when needed will help. We explain every code example line by line.'
      },
      {
        question: 'Can I self-host n8n after the course?',
        answer: 'Absolutely — a full module covers hosting, scaling and maintenance. Students receive a deployment checklist and reference configuration.'
      },
      {
        question: 'How do the live classes work?',
        answer: 'Live classes on Zoom and Google Meet, plus all future updates to the curriculum.'
      },
      {
        question: 'How do I enrol?',
        answer: 'Message us on WhatsApp using any button on this site. We will confirm availability and walk you through the next steps.'
      }
    ],
    meta: {
      title: 'n8n Automation Masterclass — Intermediate Course | AIVIZED Learn',
      description:
        'An 8-week n8n course: expressions, AI nodes, error handling, webhooks and self-hosting. Build 8 real workflows. Enrol on WhatsApp.'
    }
  },

  {
    title: 'ChatGPT Productivity Systems',
    slug: 'chatgpt-productivity-systems',
    comingSoon: true,
    code: 'AIP-101',
    category: 'AI Productivity',
    level: 'Beginner',
    duration: '4 weeks',
    price: 3000,
    originalPrice: 5000,
    featured: true,
    image: '/images/covers/chatgpt-productivity-systems.svg',
    shortDescription:
      'Turn ChatGPT into a daily work partner. Save hours on writing, research and planning with prompts you can reuse.',
    description: [
      'Most people use ChatGPT as a search bar with extra steps. This course shows you how to use it as a system: a structured set of prompts, workflows and habits that produce consistent, high-quality output for the work you actually do.',
      'Over four weeks you will build a personal toolkit — templates for writing, research synthesis, decision analysis, planning and communication — and learn the prompting principles that make the difference between generic answers and work you can use.',
      'The course is tool-agnostic enough to transfer to other assistants, but focused enough that you finish with a complete, organised system rather than a folder of loose tips.'
    ],
    outcomes: [
      'Apply prompting principles that produce consistent, usable output',
      'Build a personal library of reusable prompt templates',
      'Use AI for research synthesis without losing accuracy',
      'Create drafting and editing workflows for professional writing',
      'Use AI to analyse data, options and decisions systematically',
      'Design a daily workflow that keeps your AI toolkit maintained'
    ],
    curriculum: [
      {
        title: 'How LLMs Actually Work (For Users)',
        description: 'The mental model that makes you dramatically better at prompting.',
        lessons: [
          'What the model is doing when it answers',
          'Why context, constraints and examples change everything',
          'Limitations: hallucination, recency and overconfidence',
          'Setting up your workspace for repeatable work'
        ]
      },
      {
        title: 'The Prompting Framework',
        description: 'A repeatable structure for prompts that deliver first time.',
        lessons: [
          'Role, task, context, constraints, format',
          'Few-shot examples and when to use them',
          'Iterating effectively instead of starting over',
          'Building your first template library'
        ]
      },
      {
        title: 'Writing, Research & Analysis Workflows',
        description: 'Apply the framework to the three tasks professionals do most.',
        lessons: [
          'Drafting systems: outline, draft, critique, refine',
          'Research synthesis with source discipline',
          'Summarising documents and long threads',
          'Projects: a writing kit and a research kit'
        ]
      },
      {
        title: 'Planning, Decisions & Your Personal System',
        description: 'Turn scattered use into a maintained productivity system.',
        lessons: [
          'Decision frameworks and structured comparisons',
          'Planning: goals, weeks and project briefs with AI',
          'Organising, versioning and pruning your templates',
          'Final project: your complete personal AI toolkit'
        ]
      }
    ],
    audience: [
      'Professionals who use ChatGPT occasionally and want consistent results',
      'Writers, analysts, managers and operators who rely on clear output',
      'Students and researchers who need disciplined AI-assisted research',
      'Anyone who wants a personal system rather than random prompt tips'
    ],
    prerequisites: [
      'A ChatGPT, Claude or similar AI assistant account (free tier is fine)',
      'No technical background required',
      'A real workflow you want to improve — we will build around it'
    ],
    benefits: [
      { title: 'Measurable time savings', text: 'Templates turn twenty-minute prompt sessions into two-minute ones.' },
      { title: 'Higher-quality output', text: 'Structured prompting is the difference between drafts you rewrite and drafts you use.' },
      { title: 'A system, not tips', text: 'You finish with an organised, maintained toolkit — not a list of tricks.' },
      { title: 'Transferable skills', text: 'The principles apply to every major AI assistant, today and in future versions.' }
    ],
    faqs: [
      {
        question: 'Which AI assistant do I need?',
        answer: 'Any leading assistant works — ChatGPT, Claude or Gemini. The course uses ChatGPT for demonstrations, but every principle transfers directly.'
      },
      {
        question: 'Will this work if I only use the free tier?',
        answer: 'Yes. All exercises are completable on free tiers. Paid plans offer more capacity but are not required.'
      },
      {
        question: 'How is this different from free prompt lists online?',
        answer: 'Prompt lists give you outputs for someone else’s task. This course teaches a framework and builds a system around your own work, so the results stay consistent long after the course ends.'
      },
      {
        question: 'How do the live classes work?',
        answer: 'Live classes on Zoom and Google Meet, plus all lessons and updates.'
      },
      {
        question: 'How do I enrol?',
        answer: 'Tap any WhatsApp button to message us — we will answer questions and get you started the same day where possible.'
      }
    ],
    meta: {
      title: 'ChatGPT Productivity Systems — 4-Week Course | AIVIZED Learn',
      description:
        'A 4-week course to build reusable ChatGPT prompt systems for writing, research and planning. Simple steps, live classes. Enrol on WhatsApp.'
    }
  },

  {
    title: 'Python for AI Automation',
    slug: 'python-for-ai-automation',
    comingSoon: true,
    code: 'DEV-101',
    category: 'Development',
    level: 'Intermediate',
    duration: '8 weeks',
    price: 3000,
    originalPrice: 5000,
    featured: false,
    image: '/images/covers/python-for-ai-automation.svg',
    shortDescription:
      'Learn Python by building useful automations. Write scripts that save time — no boring theory, just projects you finish.',
    description: [
      'This course teaches Python as a practical automation tool, not an academic subject. Every concept is introduced because a real workflow needs it: parsing data, calling APIs, handling files, integrating language models and scheduling scripts to run unattended.',
      'You will write code from the first lesson. The curriculum is built around projects — a file organiser, an API data pipeline, an AI-powered document processor, a scheduled reporting bot — so the skills stick because you used them for something that mattered.',
      'By the end you will be able to read Python confidently, build your own scripts, and combine Python with the automation platforms you already know.'
    ],
    outcomes: [
      'Write clean, idiomatic Python scripts from scratch',
      'Work with files, folders and structured data formats',
      'Call and consume REST APIs programmatically',
      'Integrate LLM APIs into scripts for real tasks',
      'Schedule and monitor unattended Python jobs',
      'Debug errors using tracebacks and logging deliberately'
    ],
    curriculum: [
      {
        title: 'Python Foundations for Automators',
        description: 'The syntax and structures you will use in every script.',
        lessons: [
          'Variables, types and string handling',
          'Conditions, loops and functions',
          'Collections: lists, dictionaries and iteration',
          'Practice: a command-line task tracker'
        ]
      },
      {
        title: 'Files, Data & Structure',
        description: 'Move information in and out of your scripts reliably.',
        lessons: [
          'Reading and writing text and CSV',
          'JSON for APIs and configuration',
          'Organising files: folders, renaming, sorting',
          'Project: an automatic file organiser'
        ]
      },
      {
        title: 'APIs & Web Requests',
        description: 'Connect your scripts to the services you use every day.',
        lessons: [
          'HTTP, endpoints and authentication',
          'Working with requests and responses',
          'Pagination, rate limits and error codes',
          'Project: an API data collection pipeline'
        ]
      },
      {
        title: 'AI & LLM Integration in Python',
        description: 'Put language models inside your own scripts.',
        lessons: [
          'Calling OpenAI-compatible APIs safely',
          'Structured prompts and parsed responses',
          'Batch processing documents with checkpoints',
          'Project: an AI document processing script'
        ]
      },
      {
        title: 'Automation, Scheduling & Reliability',
        description: 'Make scripts that run themselves and tell you when they fail.',
        lessons: [
          'Command-line arguments and configuration',
          'Scheduling with cron and Task Scheduler',
          'Logging, alerts and restart strategies',
          'Project: a scheduled reporting bot'
        ]
      },
      {
        title: 'Combining Python with n8n & Final Project',
        description: 'Bridge visual automation and code, then ship your capstone.',
        lessons: [
          'Running Python from n8n workflows',
          'Webhooks as the bridge between code and no-code',
          'Packaging scripts for reuse',
          'Final project: your own end-to-end Python automation'
        ]
      }
    ],
    audience: [
      'Automation builders who have hit the limits of no-code tools',
      'n8n or Zapier users who want to add custom code steps',
      'Professionals who want a practical, project-based introduction to Python',
      'Career switchers adding programming to an automation skill set'
    ],
    prerequisites: [
      'Basic computer literacy and comfort installing desktop applications',
      'No previous programming experience required',
      'Helpful: prior completion of AI Automation Fundamentals'
    ],
    benefits: [
      { title: 'Practical coding ability', text: 'Write scripts that work — not tutorial code you forget in a week.' },
      { title: 'Escapes no-code limits', text: 'Anything a platform cannot do, you can now build yourself.' },
      { title: 'Strong career signal', text: 'Python plus automation is a rare, immediately useful combination.' },
      { title: 'A portfolio of six projects', text: 'Each one solves a real problem and can be extended for your own use.' }
    ],
    faqs: [
      {
        question: 'I have never coded before — is this too advanced?',
        answer: 'No. The course starts at zero and builds deliberately. As long as you can commit 4–6 hours per week to practice, you will keep up.'
      },
      {
        question: 'Which Python version do I need?',
        answer: 'Python 3.11 or newer. The setup module walks you through installation on Windows, macOS and Linux.'
      },
      {
        question: 'Do I need to pay for AI APIs to complete the course?',
        answer: 'No. The LLM modules can be completed within free API credit tiers, and we also show how to test locally before spending anything.'
      },
      {
        question: 'How do the live classes work?',
        answer: 'Live classes on Zoom and Google Meet, plus future updates.'
      },
      {
        question: 'How do I enrol?',
        answer: 'Contact us directly on WhatsApp from any page — we will confirm the schedule and answer your questions.'
      }
    ],
    meta: {
      title: 'Python for AI Automation — 8-Week Project Course | AIVIZED Learn',
      description:
        'Learn Python through automation projects: files, APIs, LLMs and scheduled jobs. 8 weeks, 6 projects, no coding needed. Enrol on WhatsApp.'
    }
  },

  {
    title: 'AI Agents & Autonomous Workflows',
    slug: 'ai-agents-autonomous-workflows',
    comingSoon: true,
    code: 'AIA-201',
    category: 'AI Automation',
    level: 'Advanced',
    duration: '6 weeks',
    price: 3000,
    originalPrice: 5000,
    featured: false,
    image: '/images/covers/ai-agents-autonomous-workflows.svg',
    shortDescription:
      'Build AI agents that plan, use tools and finish multi-step work on their own — with the safety checks production systems need.',
    description: [
      'AI agents are systems that do more than answer: they plan, choose tools, act and verify their own work. Building them well is a different discipline from writing prompts, and this course teaches it properly.',
      'You will move from single-step LLM calls to tool-using agents with memory, then to multi-agent workflows with explicit control flow. Equally important, you will learn the production side: guardrails, evaluation harnesses, cost control, observability and human-in-the-loop checkpoints.',
      'The capstone is a complete agent system scoped to a real problem — research, operations or content — designed, evaluated and documented to a professional standard.'
    ],
    outcomes: [
      'Explain agent architectures: planning, tool use, memory and reflection',
      'Build tool-calling agents with structured outputs and validation',
      'Design multi-agent systems with clear responsibilities and control flow',
      'Implement guardrails, permissions and human approval checkpoints',
      'Evaluate agent quality with repeatable test harnesses',
      'Control cost, latency and failure modes in production'
    ],
    curriculum: [
      {
        title: 'Agent Concepts & Architecture',
        description: 'The design patterns behind reliable agentic systems.',
        lessons: [
          'From chatbots to agents: what actually changes',
          'The agent loop: perceive, plan, act, observe',
          'Tool use, function calling and structured outputs',
          'Memory: short-term context and long-term state'
        ]
      },
      {
        title: 'Your First Tool-Using Agent',
        description: 'Build an agent that does real work with real tools.',
        lessons: [
          'Designing a safe tool interface',
          'Implementing tools: search, files, code execution',
          'Validation and recovery when the model errs',
          'Project: a research agent with citations'
        ]
      },
      {
        title: 'Multi-Agent Systems',
        description: 'Split complex work across agents without losing control.',
        lessons: [
          'Orchestrator, worker and critic patterns',
          'Handoffs, shared state and context budgeting',
          'When not to use multiple agents',
          'Project: a content pipeline with specialised agents'
        ]
      },
      {
        title: 'Guardrails, Evaluation & Safety',
        description: 'Make agents trustworthy enough for real responsibility.',
        lessons: [
          'Input/output validation and policy checks',
          'Human-in-the-loop approval patterns',
          'Building an evaluation dataset and harness',
          'Regression testing prompts and tools'
        ]
      },
      {
        title: 'Production Engineering',
        description: 'Cost, latency, observability and failure handling.',
        lessons: [
          'Tracing runs and debugging agent decisions',
          'Token budgets, caching and model routing',
          'Retries, checkpoints and idempotent actions',
          'Deployment checklist for agent systems'
        ]
      },
      {
        title: 'Capstone: Autonomous Workflow System',
        description: 'Scope, build, evaluate and document a complete agent system.',
        lessons: [
          'Scoping a problem worth automating',
          'Architecture review and risk assessment',
          'Evaluation results and iteration',
          'Final presentation and code review'
        ]
      }
    ],
    audience: [
      'Experienced automation builders ready to move beyond deterministic workflows',
      'Developers adding agentic AI to their capabilities',
      'Technical leads evaluating agent systems for their organisation',
      'Graduates of the n8n or Python courses seeking the next level'
    ],
    prerequisites: [
      'Solid experience with either n8n, Python, or both',
      'Comfort reading JSON and basic code examples',
      'Understanding of how LLM prompts behave in practice'
    ],
    benefits: [
      { title: 'A genuinely advanced skill', text: 'Agent engineering is among the most sought-after capabilities in AI right now.' },
      { title: 'Production discipline', text: 'Learn evaluation and guardrails — the parts most tutorials skip entirely.' },
      { title: 'A capstone worth showing', text: 'A complete, documented agent system scoped to a real problem.' },
      { title: 'Architectural judgement', text: 'Know when an agent is the right answer — and when a workflow is.' }
    ],
    faqs: [
      {
        question: 'Is this course suitable for beginners?',
        answer: 'No. This is our most advanced course. You should be comfortable with automation fundamentals, and ideally have completed the n8n or Python course first.'
      },
      {
        question: 'Which frameworks do you teach?',
        answer: 'We teach architecture first using the OpenAI and Anthropic tool-calling APIs directly, then show how the same patterns map to popular frameworks such as LangGraph — so you are never locked to one library.'
      },
      {
        question: 'Will I need to spend money on API usage?',
        answer: 'Course exercises are designed to stay within free or low-cost API tiers, and we teach techniques for reducing token spend that you will use in production anyway.'
      },
      {
        question: 'How do the live classes work?',
        answer: 'Live classes on Zoom and Google Meet, plus future curriculum updates.'
      },
      {
        question: 'How do I enrol?',
        answer: 'Message us on WhatsApp — we will discuss your background and confirm this course is the right fit before you enrol.'
      }
    ],
    meta: {
      title: 'AI Agents & Autonomous Workflows — Advanced Course | AIVIZED Learn',
      description:
        'A 6-week course on building AI agents: tool use, multi-agent systems, guardrails, evaluation and monitoring. Enrol on WhatsApp.'
    }
  },

  {
    title: 'AI Automation Agency Blueprint',
    slug: 'ai-agency-blueprint',
    comingSoon: true,
    code: 'BIZ-101',
    category: 'Business',
    level: 'Advanced',
    duration: '5 weeks',
    price: 3000,
    originalPrice: 5000,
    featured: false,
    image: '/images/covers/ai-agency-blueprint.svg',
    shortDescription:
      'Turn your automation skills into a business. Find clients, price your work, deliver results and get referrals.',
    description: [
      'Technical skill does not build a business on its own. This course is the commercial companion to our technical curriculum: how to position an automation service, price it, sell it, deliver it and turn early clients into referral engines.',
      'Across five weeks you will define your offer and ideal client, build a delivery framework with clear scopes and handoffs, create a pipeline of leads using content and outreach that fits your strengths, and install the operating rhythm of a small service business.',
      'The final deliverable is a complete agency playbook: positioning, price list, proposal template, delivery SOPs and a 90-day growth plan you can execute immediately.'
    ],
    outcomes: [
      'Define a sharp, differentiated automation offer and ideal client profile',
      'Price projects and retainers with confidence using value-based models',
      'Build repeatable delivery SOPs that protect scope and margins',
      'Create case studies and proposals that convert',
      'Run a consistent, ethical client acquisition process',
      'Install weekly operating metrics for a service business'
    ],
    curriculum: [
      {
        title: 'Positioning & Offer Design',
        description: 'Decide exactly what you sell, to whom, and why they should care.',
        lessons: [
          'Choosing a niche: industry vs. workflow vs. tool',
          'From skills to outcomes: packaging your offer',
          'Ideal client profiles and disqualification rules',
          'Workshop: your one-page positioning statement'
        ]
      },
      {
        title: 'Pricing, Scoping & Proposals',
        description: 'The commercial mechanics that determine your margin.',
        lessons: [
          'Project, retainer and value-based pricing compared',
          'Scoping rules that prevent drift',
          'Proposal structure that closes',
          'Templates: proposal, SOW and pricing guide'
        ]
      },
      {
        title: 'Delivery Systems',
        description: 'Deliver consistently without reinventing every engagement.',
        lessons: [
          'The automation delivery framework: audit → build → handoff',
          'Documentation clients can actually maintain',
          'Testing, acceptance criteria and sign-off',
          'SOP library: your delivery assets'
        ]
      },
      {
        title: 'Client Acquisition',
        description: 'A steady, professional pipeline that does not depend on luck.',
        lessons: [
          'Outreach that respects attention and earns replies',
          'Content and proof: case studies, demos and teardowns',
          'Referral systems with existing network',
          'Your 30-day pipeline plan'
        ]
      },
      {
        title: 'Operations & 90-Day Growth Plan',
        description: 'Run the business with clarity from week one.',
        lessons: [
          'Weekly metrics: pipeline, delivery and cash',
          'Subcontractors, tools and capacity planning',
          'Handling risk: contracts, access and data',
          'Final project: your complete agency playbook'
        ]
      }
    ],
    audience: [
      'Freelancers and automation builders ready to sell their skills systematically',
      'Technical people who want to start a service business without a sales background',
      'Agency owners standardising their automation service line',
      'Graduates of our technical courses looking to monetise their ability'
    ],
    prerequisites: [
      'Working ability to build automations (n8n, Python or equivalent)',
      'Willingness to talk to real prospects during the course',
      'No business or marketing background required'
    ],
    benefits: [
      { title: 'A complete commercial system', text: 'Positioning, pricing, delivery and sales in one coherent playbook.' },
      { title: 'Templates you will actually use', text: 'Proposals, SOWs, SOPs and metrics sheets ready to customise.' },
      { title: 'Confidence in conversations', text: 'Know how to scope, price and defend your value with prospects.' },
      { title: 'A 90-day plan', text: 'Leave with specific weekly actions, not vague ambition.' }
    ],
    faqs: [
      {
        question: 'Do I need technical skills first?',
        answer: 'Yes — you should already be able to build automations. If you are starting from zero, take AI Automation Fundamentals first, then return here.'
      },
      {
        question: 'Is this course about selling courses, not services?',
        answer: 'No. It is specifically about selling automation services to businesses — projects and retainers — not about building an info-product business.'
      },
      {
        question: 'Will I get templates and documents?',
        answer: 'Yes. Proposal, scope, SOP, case-study and metrics templates are included and you build your customised versions during the course.'
      },
      {
        question: 'How do the live classes work?',
        answer: 'Live classes on Zoom and Google Meet, plus lesson and template updates.'
      },
      {
        question: 'How do I enrol?',
        answer: 'Contact us on WhatsApp — tell us where you are starting from and we will help you decide if the timing is right.'
      }
    ],
    meta: {
      title: 'AI Automation Agency Blueprint — 5-Week Business Course | AIVIZED Learn',
      description:
        'Learn to sell automation services: positioning, pricing, delivery, proposals and a 90-day growth plan. Enrol on WhatsApp.'
    }
  },

  {
    title: 'TikTok Faceless Automation',
    slug: 'tiktok-faceless-automation',
    code: 'FAE-101',
    category: 'Faceless Automation',
    level: 'Beginner',
    duration: '1 week',
    price: 3000,
    originalPrice: 5000,
    featured: true,
    enrolled: 14,
    image: '/images/covers/tiktok-faceless-automation.svg',
    shortDescription:
      'Run a faceless TikTok account from scratch. Research, scripts, videos and posting — automated, no face needed.',
    description: [
      'This course shows you how to design and build a faceless TikTok operation end to end. You will choose a profitable niche, build a repeatable content system, and connect the tools that take an idea from prompt to published video with minimal manual work.',
      'Every day is hands-on: you will write hooks that hold attention, generate scripts with AI, assemble videos from stock and generated footage, add voice and captions, and finally wire the whole pipeline into an automation that schedules and publishes for you.',
      'By the end of the week you will have a working faceless content system, a documented process for producing videos at scale, and the judgement to know which content formats are worth doubling down on.'
    ],
    outcomes: [
      'Validate a faceless niche and define a repeatable content format',
      'Write TikTok scripts and hooks using proven AI prompting patterns',
      'Produce videos with voiceover, captions and footage — mostly automated',
      'Build an automation pipeline from idea to scheduled post',
      'Read analytics and iterate on what the algorithm rewards',
      'Run the system consistently without burning out or showing your face'
    ],
    curriculum: [
      {
        title: 'Niche Selection & Content System',
        description: 'Pick a niche you can win in and design the format you will repeat.',
        lessons: [
          'How faceless TikTok accounts actually grow',
          'Niche validation: demand, competition and monetisation',
          'Choosing your repeatable content format',
          'Workshop: your niche brief and content pillars'
        ]
      },
      {
        title: 'AI Scripts, Hooks & Voice',
        description: 'The writing and voice layer that determines watch time.',
        lessons: [
          'Hook patterns that stop the scroll',
          'Script structures for 30–60 second videos',
          'Building a reusable prompt library for scripts',
          'Voiceover with AI: tools, pacing and quality control'
        ]
      },
      {
        title: 'The Video Production Pipeline',
        description: 'Assemble finished videos from assets, quickly and consistently.',
        lessons: [
          'Sourcing stock and generated footage legally',
          'Editing workflow: scenes, cuts, captions and sound',
          'Building a visual template so every video matches',
          'Project: three finished videos from one topic'
        ]
      },
      {
        title: 'Automation & Scheduling',
        description: 'Connect the steps so content moves without you carrying it.',
        lessons: [
          'Mapping your pipeline: trigger to publish',
          'Connecting tools with n8n or Make',
          'Auto-generating titles, hashtags and descriptions',
          'Scheduling, approval gates and quality checks'
        ]
      },
      {
        title: 'Growth, Analytics & Scale',
        description: 'Turn a working system into an account that compounds.',
        lessons: [
          'Reading TikTok analytics that matter',
          'Iteration loops: kill, keep, double down',
          'Consistency systems and batch production',
          'Final project: a complete, documented faceless pipeline'
        ]
      }
    ],
    audience: [
      'Creators who want to publish consistently without appearing on camera',
      'Beginners looking for a structured entry into content automation',
      'Marketers adding short-form video to their skill set',
      'Anyone who wants a systematised side project with real growth potential'
    ],
    prerequisites: [
      'No video or automation experience required',
      'A smartphone or computer with a modern browser',
      'Willingness to post consistently while the system learns'
    ],
    benefits: [
      { title: 'A publish-ready pipeline', text: 'Go from idea to scheduled video with a process you can run weekly.' },
      { title: 'Skills that transfer', text: 'The scripting, prompting and automation patterns apply to every platform.' },
      { title: 'Consistency without burnout', text: 'Batch production and automation remove the daily content treadmill.' },
      { title: 'A real growth foundation', text: 'Analytics and iteration habits that separate accounts that grow from those that stall.' }
    ],
    faqs: [
      {
        question: 'Do I need to show my face or use my own voice?',
        answer: 'No — that is the point. The entire system is built around stock footage, AI voiceover and templated editing.'
      },
      {
        question: 'Which tools does the course use?',
        answer: 'We demonstrate with widely used editing, voiceover and automation tools, and every paid tool has a free tier that is enough to complete the course.'
      },
      {
        question: 'How long until I see results?',
        answer: 'You will have a working pipeline within the week. Growth after that depends on niche, volume and iteration — we teach you the measurement loop, not empty promises.'
      },
      {
        question: 'How do the live classes work?',
        answer: 'Live classes on Zoom and Google Meet, plus all lessons and future updates.'
      },
      {
        question: 'How do I enrol?',
        answer: 'Message us on WhatsApp using any button on this site and we will walk you through the next steps.'
      }
    ],
    meta: {
      title: 'TikTok Faceless Automation — 1-Week Course | AIVIZED Learn',
      description:
        'Build a faceless TikTok account: niche research, AI scripts, videos and scheduled posting. 1 week, live classes. Enrol on WhatsApp.'
    }
  },

  {
    title: 'YouTube Faceless Automation',
    slug: 'youtube-faceless-automation',
    code: 'FAE-102',
    category: 'Faceless Automation',
    level: 'Intermediate',
    duration: '1 week',
    price: 3000,
    originalPrice: 5000,
    featured: true,
    enrolled: 9,
    image: '/images/covers/youtube-faceless-automation.svg',
    shortDescription:
      'Build a faceless YouTube channel with one repeatable system. Research, scripts, voiceover, editing and uploads — automated.',
    description: [
      'YouTube rewards consistency and quality over personality. This course teaches you to build a faceless channel as a production system: research that finds proven topics, scripts that hold attention, a voice and editing pipeline that scales, and automation that gets videos published without friction.',
      'You will work through the full stack — from channel positioning and format choice, through AI-assisted research and long-form scriptwriting, to editing workflows, thumbnails, metadata and scheduling. Each module ends with a shipped asset, not a note-taking exercise.',
      'The capstone is a complete operating system for your channel: documented pipeline, templates, a content calendar and the analytics loop to decide what to make next.'
    ],
    outcomes: [
      'Choose a faceless YouTube format with genuine demand',
      'Research topics and build source-backed outlines with AI',
      'Write long-form scripts that retain viewers',
      'Run an efficient voiceover and editing pipeline',
      'Automate metadata, thumbnails and upload scheduling',
      'Use analytics to steer your content roadmap'
    ],
    curriculum: [
      {
        title: 'Faceless YouTube Foundations',
        description: 'Position the channel before you produce a single video.',
        lessons: [
          'Faceless formats that work on YouTube',
          'Competitor teardown: what to copy and what to avoid',
          'Channel setup, branding and playlists',
          'Workshop: your channel strategy document'
        ]
      },
      {
        title: 'Research & Outline Engine',
        description: 'Find topics worth making and structure them properly.',
        lessons: [
          'Topic mining: search demand and competition signals',
          'AI research with source discipline',
          'Outline templates for each format',
          'Project: a month of validated video ideas'
        ]
      },
      {
        title: 'Scriptwriting & Voiceover',
        description: 'The writing layer that decides watch time and retention.',
        lessons: [
          'Long-form structure: hooks, beats and payoffs',
          'Prompting AI for scripts that sound human',
          'AI voiceover quality: pacing, tone and editing',
          'Project: three complete, voiced scripts'
        ]
      },
      {
        title: 'Production & Upload Pipeline',
        description: 'From finished script to published video with minimal friction.',
        lessons: [
          'Visual sourcing and editing workflows',
          'Thumbnail design principles and templates',
          'Titles, descriptions and metadata that get clicked',
          'Automating the handoff from edit to upload'
        ]
      },
      {
        title: 'Publishing, Analytics & Monetisation',
        description: 'Operate the channel like a system that compounds.',
        lessons: [
          'Scheduling and upload consistency',
          'Reading retention and click-through data',
          'Iteration cycles: refresh, remake, retire',
          'Capstone: your complete faceless channel operating system'
        ]
      }
    ],
    audience: [
      'Intermediate creators who want systems, not hacks',
      'Automators applying their skills to a content business',
      'Marketers and solopreneurs building a faceless channel',
      'Graduates of our automation courses seeking a flagship project'
    ],
    prerequisites: [
      'Comfort with basic automation concepts (any platform)',
      'Ability to commit 4–6 focused hours',
      'A YouTube account and willingness to publish consistently'
    ],
    benefits: [
      { title: 'A systemised channel', text: 'Every step documented so publishing never depends on motivation.' },
      { title: 'Production speed', text: 'Templates and pipelines that cut per-video effort dramatically.' },
      { title: 'Editorial judgement', text: 'Research and analytics habits that tell you what to make next.' },
      { title: 'A monetisation-ready asset', text: 'A channel built on process, ready to scale with volume or team members.' }
    ],
    faqs: [
      {
        question: 'Is this suitable for complete beginners?',
        answer: 'It is intermediate: you should be comfortable with automation basics. If you are brand new, start with AI Automation Fundamentals and return afterwards.'
      },
      {
        question: 'Do I need expensive software?',
        answer: 'No. The course works with free tiers of editing, voiceover and automation tools, with optional paid upgrades clearly marked.'
      },
      {
        question: 'How much time does a faceless channel take each week?',
        answer: 'With the pipeline in place, 3–5 hours per week is realistic for a consistent upload schedule — less once your templates mature.'
      },
      {
        question: 'How do the live classes work?',
        answer: 'Live classes on Zoom and Google Meet, plus future curriculum updates.'
      },
      {
        question: 'How do I enrol?',
        answer: 'Contact us directly on WhatsApp — we will confirm the schedule and answer your questions before you join.'
      }
    ],
    meta: {
      title: 'YouTube Faceless Automation — 1-Week Course | AIVIZED Learn',
      description:
        'Build a faceless YouTube channel: research, scripts, voiceover, editing and upload automation. 1 week, live classes. Enrol on WhatsApp.'
    }
  },

  {
    title: 'Instagram Faceless Automation',
    slug: 'instagram-faceless-automation',
    code: 'FAE-103',
    category: 'Faceless Automation',
    level: 'Beginner',
    duration: '1 week',
    price: 3000,
    originalPrice: 5000,
    featured: true,
    enrolled: 11,
    image: '/images/covers/instagram-faceless-automation.svg',
    shortDescription:
      'Grow a faceless Instagram page with a simple system. Carousels, reels, captions and scheduling — automated, no design skills needed.',
    description: [
      'Instagram can be run entirely as a visual system: no face, no filming, no daily manual posting. This course teaches you to design a faceless Instagram brand and build the pipeline that produces carousels, reels and captions on schedule.',
      'You will define a niche and visual identity, build templates that make content recognisable at a glance, generate copy and visuals with AI, and connect everything to a scheduling and engagement routine that keeps the account active without consuming your week.',
      'One focused week ends with a live content engine: a bank of ready-to-post assets, a documented workflow and the analytics loop to grow from.'
    ],
    outcomes: [
      'Define a faceless Instagram niche, format mix and visual identity',
      'Design carousel and reel templates that stay on brand',
      'Generate captions, hooks and visuals with AI reliably',
      'Automate production and scheduling end to end',
      'Run a sustainable posting and engagement routine',
      'Read analytics and iterate your content mix'
    ],
    curriculum: [
      {
        title: 'Strategy & Profile Foundations',
        description: 'Decide what this account is for before building anything.',
        lessons: [
          'Faceless formats: carousels, reels and quotes',
          'Niche selection and audience definition',
          'Profile optimisation and content pillars',
          'Workshop: your account blueprint'
        ]
      },
      {
        title: 'The Content Design System',
        description: 'Templates and prompts that make every post recognisable.',
        lessons: [
          'Carousel structure and visual hierarchy',
          'Reel formats that work without a face',
          'AI prompts for captions, hooks and carousels',
          'Project: your template library'
        ]
      },
      {
        title: 'Production Automation',
        description: 'Build the pipeline from idea to scheduled post.',
        lessons: [
          'Visual production tools and batch workflows',
          'Caption generation with brand voice',
          'Connecting creation to scheduling tools',
          'Project: an automated week of content'
        ]
      },
      {
        title: 'Growth Loops & Final Build',
        description: 'Publish consistently, measure, and improve.',
        lessons: [
          'Posting cadence and hashtag discipline',
          'Engagement routines that do not eat your day',
          'Analytics: saves, shares and follower quality',
          'Final project: your complete faceless Instagram engine'
        ]
      }
    ],
    audience: [
      'Beginners who want to grow on Instagram without personal branding',
      'Designers and marketers automating visual content',
      'Side-project builders wanting a low-time-investment channel',
      'Anyone who prefers systems over daily creative pressure'
    ],
    prerequisites: [
      'No design or automation experience required',
      'An Instagram account to practise on',
      'A computer with a modern web browser'
    ],
    benefits: [
      { title: 'A recognisable visual brand', text: 'Templates that make every post unmistakably yours.' },
      { title: 'Weekly time back', text: 'Batch and automate production instead of posting daily by hand.' },
      { title: 'A complete content engine', text: 'Finish with a bank of content and a pipeline that continues without you.' },
      { title: 'Transferable automation skills', text: 'The same pipeline logic applies to any visual platform.' }
    ],
    faqs: [
      {
        question: 'Do I need design skills?',
        answer: 'No. The course is template-driven, and every design decision is explained so your outputs stay consistent without artistic training.'
      },
      {
        question: 'Will this work with a brand-new account?',
        answer: 'Yes — the course is designed for starting from zero, including profile setup and the first month of content.'
      },
      {
        question: 'How do the live classes work?',
        answer: 'Live classes on Zoom and Google Meet, plus all lessons and updates.'
      },
      {
        question: 'Do I need paid tools?',
        answer: 'No. Everything can be completed on free tiers; we clearly mark where paid plans add convenience.'
      },
      {
        question: 'How do I enrol?',
        answer: 'Tap any WhatsApp button to message us — we reply personally and can get you started quickly.'
      }
    ],
    meta: {
      title: 'Instagram Faceless Automation — 1-Week Course | AIVIZED Learn',
      description:
        'Build a faceless Instagram page: carousels, reels, captions and scheduling. 1 week, no design skills needed. Enrol on WhatsApp.'
    }
  }
];

// Faceless automation courses are listed first everywhere (cards, homepage, footer).
// Stable sort keeps relative order within each group.
courses.sort(
  (a, b) =>
    (a.category === 'Faceless Automation' ? 0 : 1) -
    (b.category === 'Faceless Automation' ? 0 : 1)
);

function getCourse(slug) {
  return courses.find((c) => c.slug === slug) || null;
}

function featuredCourses() {
  return courses.filter((c) => c.featured);
}

function categories() {
  return [...new Set(courses.map((c) => c.category))];
}

module.exports = { courses, getCourse, featuredCourses, categories };
