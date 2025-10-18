"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Amazon",
    role: "Software Development Engineer I",
    period: "2 years",
    type: "Full-time",
    team: "Finance Automation",
    projects: [
      {
        name: "VendorPaymentSystem",
        description: "High-reliability payment flows and controls across Processing, Authorization, and Payment domains",
        impact: ["Multi-million dollar transaction processing", "99.99% uptime SLA", "Cross-team integration"],
      },
      {
        name: "InvoiceIngestionTeam",
        description: "Ingestion, enrichment, and validation workflows at scale",
        impact: ["Millions of invoices processed annually", "Automated enrichment pipeline", "Data quality improvements"],
      },
      {
        name: "SubmitInvoiceService",
        description: "Unified service for invoice submission across channels (email, API, portal)",
        impact: ["Multi-channel normalization", "Reduced submission errors", "Improved vendor experience"],
      },
      {
        name: "Unified Multi-channel Invoice Ingestion",
        description: "Email/API/portal pipelines with normalization and enrichment",
        impact: ["Consolidated ingestion points", "Consistent data schema", "Faster processing times"],
      },
    ],
  },
  {
    company: "Amazon",
    role: "Software Development Engineer Intern",
    period: "6 months",
    type: "Internship",
    team: "Finance Automation",
    projects: [
      {
        name: "Data Comparator Tool",
        description: "Deterministic diffing tool for service migration validation",
        impact: ["Enabled safe service migrations", "Automated data validation", "Reduced migration risks"],
      },
      {
        name: "Invoice Matching Service",
        description: "Rules and heuristics engine to link POs, invoices, vendors, and payments",
        impact: ["Improved matching accuracy", "Reduced manual reconciliation", "Faster payment cycles"],
      },
    ],
  },
];

const techHighlights = [
  "High-scale distributed systems",
  "Multi-team coordination",
  "Production reliability (99.99% SLA)",
  "Data pipeline optimization",
  "Service migration tooling",
  "Cross-channel integration",
];

export default function ExperiencePage() {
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
              Professional <span className="text-gradient">Experience</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Building high-reliability systems at scale — from Amazon's finance infrastructure to AI-powered automation.
            </p>
          </div>

          <div className="space-y-12">
            {experiences.map((exp, expIndex) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: expIndex * 0.2 }}
              >
                <Card className="border-primary/50">
                  <CardHeader>
                    <div className="flex items-start justify-between flex-wrap gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <Building2 className="w-6 h-6 text-primary" />
                          <CardTitle className="text-2xl">{exp.company}</CardTitle>
                        </div>
                        <h3 className="text-xl font-semibold text-muted-foreground">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                          <span>•</span>
                          <span>{exp.team}</span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-sm">
                        {exp.type}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {exp.projects.map((project, projIndex) => (
                      <motion.div
                        key={project.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: projIndex * 0.1 }}
                        className="space-y-3 pb-6 last:pb-0 border-b last:border-0 border-border"
                      >
                        <h4 className="font-semibold text-lg text-primary">{project.name}</h4>
                        <p className="text-muted-foreground">{project.description}</p>
                        <ul className="space-y-1">
                          {project.impact.map((item, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-start">
                              <span className="text-primary mr-2">•</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Key Takeaways</h2>
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-2">
                  {techHighlights.map((highlight, index) => (
                    <motion.div
                      key={highlight}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <Badge variant="secondary" className="text-sm">
                        {highlight}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold">What I Learned</h2>
            <Card className="border-primary/50">
              <CardContent className="pt-6 space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Reliability is non-negotiable.</strong> Working on systems that process millions in payments taught me the importance of error handling, retries, monitoring, and graceful degradation.
                </p>
                <p>
                  <strong className="text-foreground">Scale changes everything.</strong> Solutions that work for thousands of records fail at millions. I learned to think about data structures, indexes, and architectural patterns early.
                </p>
                <p>
                  <strong className="text-foreground">Cross-team collaboration is a skill.</strong> Large systems require clear APIs, documentation, and communication. I learned to design for other teams, not just my own.
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
