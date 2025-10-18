"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/cards/project-card";

const featuredProjects = [
  {
    slug: "ledgerpilot",
    title: "LedgerPilot",
    description: "Invoice automation pipeline for SMEs with AI extraction and Zoho Books integration",
    tags: ["ai", "automation", "finance"],
    status: "In Production",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    slug: "ecomradar",
    title: "EcomRadar",
    description: "AI-powered ecommerce research assistant with RAG over product data",
    tags: ["ai", "ecommerce"],
    status: "In Production",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    slug: "solsniper",
    title: "SolSniper",
    description: "Solana new-coin tracker with sentiment fusion and trading signals",
    tags: ["web3", "solana", "ai"],
    status: "Active",
    gradient: "from-green-500 to-emerald-500",
  },
];

export function FeaturedProjects() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Production systems that solve real problems — from AI agents to Web3 tools
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button variant="outline" size="lg" className="group" asChild>
            <Link href="/projects">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
