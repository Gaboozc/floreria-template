// Encabezado de sección — estilo romántico con divisor floral
import { motion } from "framer-motion"
import { fadeInUp, viewportOnce } from "../../styles/animations"

const SectionHeader = ({ eyebrow, title, subtitle, align = "center", light = false, className = "" }) => {
  const tc   = light ? "#faf6f1" : "#2d4a3e"
  const tsub = light ? "rgba(250,246,241,0.65)" : "#6b5c4e"

  return (
    <motion.div
      className={`mb-12 ${align === "center" ? "text-center" : ""} ${className}`}
      initial="hidden" whileInView="visible" viewport={viewportOnce} variants={fadeInUp}
    >
      {/* Eyebrow con ornamento */}
      {eyebrow && (
        <div className={`flex items-center gap-3 mb-3 ${align === "center" ? "justify-center" : ""}`}>
          <span style={{ color: "#c9a96e", fontSize: "14px" }}>✦</span>
          <span className="text-[11px] tracking-[0.22em] uppercase font-medium" style={{ color: "#c9a96e", fontFamily: "'Lato', sans-serif" }}>
            {eyebrow}
          </span>
          <span style={{ color: "#c9a96e", fontSize: "14px" }}>✦</span>
        </div>
      )}

      {/* Título display serif */}
      <h2 className="font-display font-semibold leading-tight mb-3"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: tc, fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        {title}
      </h2>

      {/* Divisor floral dorado */}
      <div className={`flex items-center gap-2 mb-4 ${align === "center" ? "justify-center" : ""}`}>
        <div className="h-px w-10" style={{ background: "linear-gradient(90deg, transparent, #c9a96e)" }} />
        <span style={{ color: "#c9a96e", fontSize: "12px" }}>✿</span>
        <div className="h-px w-10" style={{ background: "linear-gradient(90deg, #c9a96e, transparent)" }} />
      </div>

      {subtitle && (
        <p className={`text-base leading-relaxed max-w-xl italic ${align === "center" ? "mx-auto" : ""}`}
          style={{ color: tsub, fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1.1rem" }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
export default SectionHeader
