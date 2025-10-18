"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Rocket, Target, Zap } from "lucide-react";
import { siteConfig } from "@/lib/constants";

const focuses = [
  {
    icon: Brain,
    title: "Agentic Systems",
    description: "Tool-enabled AI agents with RAG, function calling, and action graphs",
  },
  {
    icon: Zap,
    title: "Production Automations",
    description: "Content, ecommerce research, finance ops — all end-to-end",
  },
  {
    icon: Rocket,
    title: "Solana + Web3",
    description: "On-chain data, heuristics, and social sentiment fusion",
  },
  {
    icon: Target,
    title: "Human-in-the-Loop",
    description: "Deterministic workflows with guardrails and approvals",
  },
];

const achievements = [
  {
    metric: "Hours → Minutes",
    description: "Invoice processing via LedgerPilot with vendor/item auto-creation",
  },
  {
    metric: "10-20x Throughput",
    description: "Research acceleration with EcomRadar + DropIntel",
  },
  {
    metric: "Days → Hours",
    description: "Content production cycles via ReelrOS/DreamReelr pipelines",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto space-y-16"
        >
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
              About <span className="text-gradient">Me</span>
            </h1>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                I'm <strong className="text-foreground">{siteConfig.name}</strong>, an AI + Web3 Engineer with a track record of building production systems that solve real problems.
              </p>
              <p>
                After <strong className="text-foreground">2.5 years at Amazon</strong> (6-month internship + 2 years as SDE-I) working on Finance Automation systems, I transitioned to building AI agents, automation tools, and Web3 applications full-time.
              </p>
              <p>
                My strength lies in turning <strong className="text-foreground">ambiguous workflows into deterministic agents</strong> with human-in-the-loop guardrails. I ship fast across the entire stack: design → data → infrastructure → backend → frontend.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Current Focus</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {focuses.map((focus, index) => (
                <motion.div
                  key={focus.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <focus.icon className="w-6 h-6 text-primary" />
                        </div>
                        <CardTitle>{focus.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{focus.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Impact & Achievements</h2>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.metric}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Badge variant="default" className="text-lg px-4 py-2">
                          {achievement.metric}
                        </Badge>
                        <p className="text-muted-foreground flex-1">
                          {achievement.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Philosophy</h2>
            <Card className="border-primary/50">
              <CardContent className="pt-6 space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Ship fast, measure outcomes.</strong> I prefer clean, premium UX with demonstrable impact over feature bloat.
                </p>
                <p>
                  <strong className="text-foreground">End-to-end ownership.</strong> From initial design and data pipelines to infrastructure, backend APIs, and frontend — I handle the full stack to ensure cohesive solutions.
                </p>
                <p>
                  <strong className="text-foreground">Human-in-the-loop by default.</strong> AI agents should augment human decision-making, not replace it. Every system I build includes approval workflows and audit trails.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Currently</h2>
            <p className="text-lg text-muted-foreground">
              Building <a href={siteConfig.neuraledge} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">NeuralEdge</a> — an umbrella for AI agents and integration frameworks, with a focus on positioning and delivery systems for production use cases.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
