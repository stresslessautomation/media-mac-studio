interface Props {
  title: string
  subtitle?: string
  centered?: boolean
}

export default function SectionHeading({ title, subtitle, centered = true }: Props) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-glow" style={{ fontFamily: 'Playfair Display', color: '#C8A97E' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[#E8D5B7]/60 max-w-2xl mx-auto text-lg">
          {subtitle}
        </p>
      )}
      <div className="mt-6 mx-auto w-24 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C8A97E, transparent)' }} />
    </div>
  )
}
