// Logo placeholder con ícono floral para floristería
import { motion } from "framer-motion"

export const PlaceholderLogo = ({ className = "", size = "md", light = false }) => {
  const s = { sm: { t: "text-base", sub: "text-[9px]", i: 28 }, md: { t: "text-lg", sub: "text-[10px]", i: 34 }, lg: { t: "text-xl", sub: "text-[11px]", i: 40 } }[size] || { t: "text-lg", sub: "text-[10px]", i: 34 }
  const tc = light ? "#faf6f1" : "#2d4a3e"
  const ac = "#c9a96e"

  return (
    <motion.div className={`inline-flex items-center gap-2.5 cursor-default select-none ${className}`} whileHover={{ opacity: 0.85 }} transition={{ duration: 0.2 }}>
      {/* Ícono SVG floral — flor de 5 pétalos estilizada */}
      <svg width={s.i} height={s.i} viewBox="0 0 36 36" fill="none">
        {/* Pétalos en 5 posiciones */}
        {[0, 72, 144, 216, 288].map((angle, i) => (
          <ellipse key={i}
            cx={18 + 8 * Math.cos((angle - 90) * Math.PI / 180)}
            cy={18 + 8 * Math.sin((angle - 90) * Math.PI / 180)}
            rx="5" ry="8"
            fill={i % 2 === 0 ? tc : ac}
            opacity={i % 2 === 0 ? "0.85" : "0.7"}
            transform={`rotate(${angle}, ${18 + 8 * Math.cos((angle - 90) * Math.PI / 180)}, ${18 + 8 * Math.sin((angle - 90) * Math.PI / 180)})`}
          />
        ))}
        {/* Centro de la flor */}
        <circle cx="18" cy="18" r="5" fill={ac} />
        <circle cx="18" cy="18" r="3" fill={tc} opacity="0.6" />
      </svg>

      <div className="flex flex-col leading-none gap-0.5">
        <span className={`${s.t} font-display font-semibold tracking-wide`} style={{ color: tc, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
          Tu Floristería
        </span>
        <span className={`${s.sub} tracking-[0.18em] uppercase`} style={{ color: ac }}>
          Arreglos Florales
        </span>
      </div>
    </motion.div>
  )
}

export default PlaceholderLogo
