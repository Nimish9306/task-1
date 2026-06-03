interface SkillCardProps {
  name: string
  icon?: React.ReactNode
  category?: string
  delay?: number
}

export function SkillCard({ name, icon, delay = 0 }: SkillCardProps) {
  return (
    <div
      className="glass-effect-hover p-4 rounded-lg border border-cyan-500/20 hover:border-purple-500/50 transition-all duration-300 cursor-default"
      style={{
        animation: `slideUp 0.6s ease-out ${delay}ms forwards`,
        opacity: 0,
      }}
    >
      {icon && <div className="mb-3 text-cyan-400 flex items-center justify-center">{icon}</div>}
      <p className="text-center font-medium text-foreground/90 hover:text-cyan-400 transition-colors">
        {name}
      </p>
    </div>
  )
}
