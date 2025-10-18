import Link from "next/link";
import { Github, Twitter, Mail, ExternalLink } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-1">
              <span className="text-lg font-mono font-bold text-muted-foreground">
                &lt;
              </span>
              <h3 className="text-base font-mono font-bold text-gradient">
                SHANKAR
              </h3>
              <span className="text-lg font-mono font-bold text-muted-foreground">
                /&gt;
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              {siteConfig.title}
            </p>
            <div className="flex space-x-4">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Projects</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/projects?tag=ai"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  AI Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?tag=web3"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Web3 Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?tag=automation"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Automation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Current Work</h4>
            <a
              href={siteConfig.neuraledge}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
            >
              NeuralEdge
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Built with Next.js, Tailwind CSS, and Framer Motion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
