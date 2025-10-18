"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skills = {
  "Languages": ["Python", "TypeScript", "JavaScript", "SQL", "Go", "Shell"],
  "Frameworks": ["Next.js", "React", "Django", "Flask", "FastAPI", "Node.js"],
  "AI & LLM": ["OpenAI", "Claude", "Gemini", "Ollama", "RAG", "Prompt Engineering"],
  "Data & Databases": ["PostgreSQL", "Supabase", "Vector Search", "ETL", "Playwright"],
  "Infrastructure": ["Docker", "AWS", "Cloudflare", "GitHub Actions", "CUDA"],
  "Integrations": ["Zoho", "Telegram", "Discord", "Gmail", "Stripe", "ComfyUI"],
};

export function TechStack() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Full-stack expertise across AI, Web3, and modern cloud infrastructure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-primary">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + index * 0.05 }}
                  >
                    <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
