"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  status?: string;
  gradient?: string;
  links?: {
    demo?: string;
    repo?: string;
  };
}

export function ProjectCard({
  slug,
  title,
  description,
  tags,
  status,
  gradient = "from-primary to-secondary",
  links,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`}>
      <Card className="group h-full hover:border-primary/50 transition-all duration-300 card-glow overflow-hidden">
        <div className={cn("h-2 bg-gradient-to-r", gradient)} />
        
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
            {status && (
              <Badge variant="secondary" className="ml-2 text-xs">
                {status}
              </Badge>
            )}
          </div>
          <CardDescription className="line-clamp-2">{description}</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
          Learn more →
        </CardFooter>
      </Card>
    </Link>
  );
}
