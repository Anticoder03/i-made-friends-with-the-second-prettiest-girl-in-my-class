import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  index,
  className = '',
}) {
  const isDark = tone === 'dark'
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`flex max-w-4xl flex-col ${alignment} ${className}`}>
      <Reveal>
        <div
          className={`flex items-center gap-3 ${
            isDark ? 'text-umi-300' : 'text-sunset'
          }`}
        >
          {index && (
            <span className="font-display text-sm italic opacity-70">{index}</span>
          )}
          <span className="h-px w-9 bg-current opacity-60" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`mt-6 max-w-3xl text-[clamp(2.15rem,4.4vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.025em] ${
            isDark ? 'text-cream' : 'text-midnight'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-6 max-w-2xl text-[15px] leading-relaxed sm:text-base ${
              isDark ? 'text-twilight-200/75' : 'text-muted'
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
