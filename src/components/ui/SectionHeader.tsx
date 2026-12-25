interface SectionHeaderProps {
  index: string
  title: string
  subtitle?: string
}

export default function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center gap-2 mb-10">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-primary-soft text-primary border border-primary/20">
        <span>{index}</span>
        <span>/</span>
        <span>{title.toLowerCase()}</span>
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-fg">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm sm:text-base text-muted">
          {subtitle}
        </p>
      )}
    </div>
  )
}
