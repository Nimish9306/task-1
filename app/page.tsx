'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { SectionTitle } from '@/components/section-title'
import { SkillCard } from '@/components/skill-card'
import { ProjectCard } from '@/components/project-card'
import { ContactForm } from '@/components/contact-form'
import { ArrowDown, Code2, Database, Globe, Zap } from 'lucide-react'

export default function Home() {
  const [scrollY, setScrollY] = useState(0)
  const [inViewElements, setInViewElements] = useState<Set<string>>(new Set())

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      
      // Intersection Observer for animations
      const elements = document.querySelectorAll('.scroll-animate')
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight - 100) {
          el.classList.add('in-view')
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Floating background orbs
  useEffect(() => {
    const canvas = document.getElementById('gradient-canvas') as HTMLCanvasElement
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = [
      { x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: 0.5, vy: 0.5, r: 150 },
      { x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: -0.3, vy: 0.3, r: 200 },
      { x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: 0.3, vy: -0.4, r: 180 },
    ]

    const animate = () => {
      ctx.fillStyle = '#0f0a1f'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x - p.r < 0 || p.x + p.r > canvas.width) p.vx *= -1
        if (p.y - p.r < 0 || p.y + p.r > canvas.height) p.vy *= -1

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
        gradient.addColorStop(0, 'rgba(0, 217, 255, 0.15)')
        gradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.05)')
        gradient.addColorStop(1, 'rgba(0, 217, 255, 0)')

        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const skills = {
    frontend: [
      { name: 'React.js', icon: <Code2 className="w-5 h-5" /> },
      { name: 'Next.js', icon: <Globe className="w-5 h-5" /> },
      { name: 'JavaScript', icon: <Code2 className="w-5 h-5" /> },
      { name: 'TypeScript', icon: <Code2 className="w-5 h-5" /> },
      { name: 'Tailwind CSS', icon: <Zap className="w-5 h-5" /> },
      { name: 'HTML5', icon: <Code2 className="w-5 h-5" /> },
      { name: 'CSS3', icon: <Code2 className="w-5 h-5" /> },
      { name: 'Bootstrap', icon: <Code2 className="w-5 h-5" /> },
      { name: 'GSAP', icon: <Zap className="w-5 h-5" /> },
      { name: 'Three.js', icon: <Zap className="w-5 h-5" /> },
    ],
    backend: [
      { name: 'Node.js', icon: <Code2 className="w-5 h-5" /> },
      { name: 'Express.js', icon: <Code2 className="w-5 h-5" /> },
      { name: 'REST APIs', icon: <Globe className="w-5 h-5" /> },
      { name: 'MongoDB', icon: <Database className="w-5 h-5" /> },
    ],
    languages: [
      { name: 'Java', icon: <Code2 className="w-5 h-5" /> },
      { name: 'JavaScript', icon: <Code2 className="w-5 h-5" /> },
      { name: 'TypeScript', icon: <Code2 className="w-5 h-5" /> },
      { name: 'C', icon: <Code2 className="w-5 h-5" /> },
    ],
    tools: [
      { name: 'Git', icon: <Code2 className="w-5 h-5" /> },
      { name: 'GitHub', icon: <Code2 className="w-5 h-5" /> },
      { name: 'Vercel', icon: <Zap className="w-5 h-5" /> },
      { name: 'Figma', icon: <Globe className="w-5 h-5" /> },
    ],
  }

  const projects = [
    {
      title: 'WebMorph',
      description: 'An AI-powered website generation platform featuring authentication, AI integration, and dynamic website rendering capabilities.',
      technologies: ['Next.js', 'TypeScript', 'AI APIs', 'Tailwind CSS'],
      demoUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Job Portal',
      description: 'A full-stack recruitment platform that enables recruiters to post jobs and candidates to manage applications efficiently.',
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      demoUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'iPhone 15 Pro Inspired',
      description: 'A visually rich interactive website featuring immersive 3D product showcases and smooth animations inspired by Apple\'s product pages.',
      technologies: ['React.js', 'Three.js', 'GSAP'],
      demoUrl: '#',
      githubUrl: '#',
    },
  ]

  return (
    <>
      <canvas
        id="gradient-canvas"
        className="fixed inset-0 w-full h-full pointer-events-none -z-10"
      />
      <Navbar />

      <main className="w-full">
        {/* Hero Section */}
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center pt-20 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
          <div className="max-w-6xl mx-auto w-full">
            <div className="text-center space-y-8 animate-fade-in">
              {/* Main Title with Gradient Animation */}
              <div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
                  <span className="gradient-text-animated block mb-4">Nimish Agarwal</span>
                  <span className="gradient-text text-3xl sm:text-5xl font-semibold">
                    Full-Stack Developer
                  </span>
                </h1>
              </div>

              {/* Tagline with Typewriter effect */}
              <p className="text-lg sm:text-xl bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent max-w-2xl mx-auto text-balance leading-relaxed font-semibold">
                Building modern web experiences with React, Next.js, and cutting-edge technologies
              </p>

              {/* Description */}
              <p className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent text-base sm:text-lg max-w-3xl mx-auto text-balance leading-relaxed">
                I&apos;m a passionate Full-Stack Developer and Engineering student with a strong interest in creating scalable, user-friendly, and visually engaging web applications. I enjoy transforming innovative ideas into real-world digital products through modern technologies and continuous learning.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <a
                  href="#projects"
                  className="px-8 py-3 rounded-lg bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="px-8 py-3 rounded-lg border border-cyan-500/50 text-cyan-400 font-semibold hover:bg-cyan-500/10 transition-all duration-300 inline-flex items-center justify-center"
                >
                  Get In Touch
                </a>
              </div>

              {/* Scroll Indicator */}
              <div className="pt-12 animate-bounce">
                <ArrowDown className="w-6 h-6 mx-auto text-cyan-400" />
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <SectionTitle
              title="About Me"
              subtitle="Curious developer passionate about creating beautiful and functional web experiences"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center scroll-animate">
              {/* Left Content */}
              <div className="space-y-6">
                <p className="text-foreground/80 leading-relaxed">
                  I&apos;m a dedicated engineering student specializing in web development and software engineering. I have experience building full-stack applications using modern technologies and enjoy solving real-world problems through code.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  My interests include frontend development, backend systems, UI/UX design, and AI-powered applications. I believe in continuous learning and staying updated with the latest technologies in the web development ecosystem.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  {[
                    { label: 'Projects', value: '15+' },
                    { label: 'Skills', value: '20+' },
                    { label: 'Experience', value: '3+ Yrs' },
                    { label: 'Clients', value: 'Startups' },
                  ].map((stat) => (
                    <div key={stat.label} className="glass-effect p-4 rounded-lg border border-cyan-500/20 hover:border-purple-500/50 transition-colors">
                      <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">{stat.value}</div>
                      <div className="text-sm text-foreground/60">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right - Image Placeholder */}
              <div className="relative">
                <div className="aspect-square rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  <span className="text-foreground/30 text-lg">Profile Image</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-cyan-500/5 border-y border-cyan-500/20">
          <div className="max-w-6xl mx-auto">
            <SectionTitle
              title="Skills & Technologies"
              subtitle="A diverse toolkit for building modern web applications"
            />

            <div className="space-y-12">
              {[
                { title: 'Frontend Development', skills: skills.frontend },
                { title: 'Backend Development', skills: skills.backend },
                { title: 'Programming Languages', skills: skills.languages },
                { title: 'Tools & Technologies', skills: skills.tools },
              ].map((skillGroup, groupIndex) => (
                <div key={skillGroup.title}>
                  <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">{skillGroup.title}</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {skillGroup.skills.map((skill, index) => (
                      <SkillCard
                        key={skill.name}
                        name={skill.name}
                        icon={skill.icon}
                        delay={groupIndex * 100 + index * 50}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <SectionTitle
              title="Featured Projects"
              subtitle="Showcasing some of my best work and technical achievements"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  {...project}
                  delay={index * 150}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-cyan-500/5 border-y border-cyan-500/20">
          <div className="max-w-6xl mx-auto">
            <SectionTitle
              title="Education"
              subtitle="Building strong foundations in computer science and engineering"
            />

            <div className="max-w-2xl scroll-animate">
              <div className="glass-effect p-8 rounded-lg border border-cyan-500/20 hover:border-purple-500/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-white mb-2">Bachelor of Engineering</h3>
                    <p className="text-cyan-400 mb-3">Currently Pursuing</p>
                    <p className="text-foreground/70 mb-4">
                      Specializing in Full-Stack Web Development, Software Engineering, Data Structures & Algorithms, and Modern JavaScript Frameworks.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Web Development', 'Software Engineering', 'DSA', 'Modern JS'].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <SectionTitle
              title="Get In Touch"
              subtitle="Have a project in mind? Let&apos;s collaborate and build something amazing"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-6 scroll-animate">
                <div className="glass-effect p-6 rounded-lg border border-cyan-500/20 hover:border-purple-500/50 transition-all">
                  <h4 className="font-semibold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">Email</h4>
                  <a href="mailto:nimishagrawal627@gmail.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                    nimishagrawal627@gmail.com
                  </a>
                </div>
                <div className="glass-effect p-6 rounded-lg border border-cyan-500/20 hover:border-purple-500/50 transition-all">
                  <h4 className="font-semibold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">Phone</h4>
                  <a href="tel:+917906139937" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                    +91 7906139937
                  </a>
                </div>
                <div className="glass-effect p-6 rounded-lg border border-cyan-500/20 hover:border-purple-500/50 transition-all">
                  <h4 className="font-semibold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">Social Links</h4>
                  <div className="flex gap-4">
                    <a href="https://www.linkedin.com/in/nimish-agarwal-b0062b307/" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
                      LinkedIn
                    </a>
                    <a href="https://github.com/Nimish9306" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="scroll-animate">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
