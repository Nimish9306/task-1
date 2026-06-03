'use client'

import { ArrowUpRight, Github } from 'lucide-react'

interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
  demoUrl?: string
  githubUrl?: string
  imageUrl?: string
  delay?: number
}

export function ProjectCard({
  title,
  description,
  technologies,
  demoUrl,
  githubUrl,
  delay = 0,
}: ProjectCardProps) {
  return (
    <div
      className="glass-effect-hover group rounded-lg overflow-hidden border border-cyan-500/20 transition-all duration-300 hover:border-purple-500/50 flex flex-col h-full"
      style={{
        animation: `slideUp 0.6s ease-out ${delay}ms forwards`,
        opacity: 0,
      }}
    >
      {/* Image placeholder */}
      <div className="h-48 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 flex items-center justify-center border-b border-cyan-500/10 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        <span className="text-foreground/30 text-sm">Project Visual</span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
          {title}
        </h3>
        <p className="text-foreground/70 text-sm mb-4 flex-grow">{description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 flex-1 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all text-sm font-medium group/btn"
            >
              Live Demo
              <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 flex-1 px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 hover:bg-purple-500/20 hover:border-purple-500/50 transition-all text-sm font-medium group/btn"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
