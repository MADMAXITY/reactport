"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProjectMetadata } from "@/lib/mdx";
import { ProjectCard } from "@/components/cards/project-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const projectTags = ["all", "ai", "web3", "automation", "ecommerce", "finance", "content", "solana"];

interface ProjectsClientProps {
  projects: ProjectMetadata[];
}

export function ProjectsClient({ projects }: ProjectsClientProps) {
  const [selectedTag, setSelectedTag] = useState("all");
  
  const filteredProjects = selectedTag === "all"
    ? projects
    : projects.filter((project) => project.tags.includes(selectedTag));

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
              My <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A collection of AI agents, automation systems, and Web3 tools — all production-ready and solving real problems.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {projectTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTag === tag ? "default" : "outline"}
                className={cn(
                  "cursor-pointer transition-all",
                  selectedTag === tag && "ring-2 ring-primary ring-offset-2"
                )}
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="pt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <ProjectCard
                    slug={project.slug}
                    title={project.title}
                    description={project.one_liner}
                    tags={project.tags}
                    status={project.status}
                    links={project.links}
                  />
                </motion.div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No projects found for this tag.</p>
              </div>
            )}

            <div className="mt-12 text-center text-sm text-muted-foreground">
              Showing {filteredProjects.length} of {projects.length} projects
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
