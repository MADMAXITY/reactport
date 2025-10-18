"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Cloud, Zap, Brain, Puzzle } from "lucide-react";

const skillCategories = [
  {
    icon: Code,
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "Go (basic)", "Shell"],
    color: "text-blue-500",
  },
  {
    icon: Zap,
    category: "Frameworks & Libraries",
    skills: ["Next.js", "React", "Django", "Flask", "FastAPI", "Node.js"],
    color: "text-purple-500",
  },
  {
    icon: Brain,
    category: "AI & LLM",
    skills: [
      "OpenAI",
      "Claude",
      "Gemini",
      "Ollama/llama.cpp",
      "RAG (Postgres + embeddings)",
      "Prompt Engineering",
      "Function/Tool Calling",
    ],
    color: "text-green-500",
  },
  {
    icon: Database,
    category: "Data & Databases",
    skills: [
      "PostgreSQL",
      "Supabase",
      "Vector Search",
      "ETL Pipelines",
      "Scrapers (Playwright)",
    ],
    color: "text-yellow-500",
  },
  {
    icon: Cloud,
    category: "Infrastructure",
    skills: [
      "Docker",
      "WSL + CUDA",
      "AWS (EC2/Lambda)",
      "Cloudflare Tunnels",
      "ngrok",
      "GitHub Actions",
    ],
    color: "text-cyan-500",
  },
  {
    icon: Puzzle,
    category: "Integrations",
    skills: [
      "Zoho Books",
      "Telegram",
      "Discord",
      "Gmail/Docs/Drive",
      "Stripe (basic)",
      "ComfyUI",
    ],
    color: "text-pink-500",
  },
];

const techHighlights = [
  {
    title: "LLM Operations",
    items: [
      "Tool calling and function execution",
      "Deterministic planners and workflows",
      "Guardrails and validation",
      "Prompt versioning and evals",
    ],
  },
  {
    title: "RAG Systems",
    items: [
      "Postgres + embeddings for vector search",
      "Query planning and optimization",
      "Re-ranking for domain QA",
      "Hybrid search (semantic + keyword)",
    ],
  },
  {
    title: "Pipeline Orchestration",
    items: [
      "n8n for DAGs and workflows",
      "Retries and error handling",
      "Alerting and monitoring",
      "Human approval checkpoints",
    ],
  },
  {
    title: "Infrastructure",
    items: [
      "Cloudflare tunnels for secure access",
      "Dockerized service deployment",
      "EC2 runners for compute",
      "GPU local dev (WSL + CUDA)",
    ],
  },
];

export default function SkillsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto space-y-16"
        >
          <div className="space-y-6 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
              Skills & <span className="text-gradient">Expertise</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Full-stack capabilities across AI, Web3, and modern cloud infrastructure — from design to deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-${category.color}/10`}>
                        <category.icon className={`w-6 h-6 ${category.color}`} />
                      </div>
                      <CardTitle>{category.category}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.3,
                            delay: index * 0.1 + skillIndex * 0.05,
                          }}
                        >
                          <Badge
                            variant="secondary"
                            className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                          >
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Technical Deep Dives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {techHighlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle className="text-primary">{highlight.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {highlight.items.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start">
                            <span className="text-primary mr-2">▸</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center">How I Learn</h2>
            <Card className="border-primary/50">
              <CardContent className="pt-6 space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Learn by building.</strong> Every project teaches me something new — whether it's a new AI model, a Web3 protocol, or an integration API.
                </p>
                <p>
                  <strong className="text-foreground">Production over perfection.</strong> I prioritize shipping working systems and iterating based on real user feedback over endlessly polishing in development.
                </p>
                <p>
                  <strong className="text-foreground">Stay current.</strong> I actively follow AI research, Web3 developments, and infrastructure trends to ensure my stack remains relevant.
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
