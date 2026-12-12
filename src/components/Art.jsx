/** Built-in illustrations used as graceful fallbacks when a photo is missing. */

export function LandscapeArt({ hue = 150, label, className = '' }) {
  const a = `hsl(${hue} 38% 22%)`, b = `hsl(${hue} 34% 32%)`, c = `hsl(${hue} 30% 42%)`, sky1 = `hsl(${hue} 30% 16%)`
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: `linear-gradient(180deg, ${sky1}, hsl(${(hue + 20) % 360} 35% 30%))` }}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="300" cy="90" r="34" fill="#C9A45C" opacity=".85" />
        <path d="M0 210 L70 130 L130 190 L200 110 L280 200 L340 150 L400 210 V300 H0Z" fill={c} opacity=".55" />
        <path d="M0 240 L90 170 L170 230 L250 160 L330 235 L400 190 V300 H0Z" fill={b} />
        <path d="M0 275 Q100 240 200 262 T400 255 V300 H0Z" fill={a} />
      </svg>
      {label && <span className="absolute bottom-3 left-4 font-display text-lg text-white/90">{label}</span>}
    </div>
  )
}

export function VehicleArt({ type = 'sedan', className = '' }) {
  const body = '#123D32', glass = '#DCE8E3', gold = '#C9A45C'
  const shapes = {
    car: <><path d="M40 118 L58 82 Q64 74 76 74 H150 Q164 74 172 84 L190 118Z" fill={body} /><path d="M70 84 H118 V108 H58Z M126 84 H158 L172 108 H126Z" fill={glass} /></>,
    sedan: <><path d="M26 118 L50 90 Q58 80 72 78 H148 Q162 78 172 90 L208 104 V118Z" fill={body} /><path d="M78 88 H118 V106 H62Z M126 88 H156 L174 106 H126Z" fill={glass} /></>,
    suv: <><path d="M26 118 V88 Q26 76 40 74 H168 Q182 74 190 88 L206 106 V118Z" fill={body} /><path d="M50 82 H100 V104 H40Z M108 82 H164 L180 104 H108Z" fill={glass} /></>,
    van: <><path d="M22 118 V84 Q22 70 38 70 H168 Q182 70 190 84 L210 106 V118Z" fill={body} /><path d="M40 78 H84 V102 H40Z M92 78 H132 V102 H92Z M140 78 H168 L184 102 H140Z" fill={glass} /></>,
    coach: <><path d="M14 118 V70 Q14 58 28 58 H180 Q196 58 204 72 L214 106 V118Z" fill={body} /><path d="M26 68 H62 V94 H26Z M70 68 H106 V94 H70Z M114 68 H150 V94 H114Z M158 68 H182 L194 94 H158Z" fill={glass} /></>,
  }
  return (
    <svg viewBox="0 0 240 150" className={className} role="img" aria-label="Vehicle illustration">
      <ellipse cx="120" cy="132" rx="96" ry="7" fill="#000" opacity=".12" />
      {shapes[type] || shapes.sedan}
      <rect x="22" y="112" width="190" height="4" fill={gold} opacity=".9" rx="2" />
      <circle cx="62" cy="120" r="12" fill="#17231F" /><circle cx="62" cy="120" r="5" fill="#C9D3CF" />
      <circle cx="170" cy="120" r="12" fill="#17231F" /><circle cx="170" cy="120" r="5" fill="#C9D3CF" />
    </svg>
  )
}
