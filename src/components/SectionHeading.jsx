export default function SectionHeading({ title, text, light = false, align = 'left', id }) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
      <h2 id={id} className={`text-4xl leading-[1.1] sm:text-5xl ${light ? 'text-cream' : 'text-forest'}`}>{title}</h2>
      {text && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-cream/75' : 'text-charcoal/70'}`}>{text}</p>}
    </div>
  )
}
