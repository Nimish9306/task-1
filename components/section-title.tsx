interface SectionTitleProps {
  title: string
  subtitle?: string
  className?: string
}

export function SectionTitle({ title, subtitle, className = '' }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${className}`}>
      <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-balance">
        <span className="gradient-text-animated">{title}</span>
      </h2>
      {subtitle && (
        <p className="bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent text-lg max-w-2xl font-medium">{subtitle}</p>
      )}
    </div>
  )
}
