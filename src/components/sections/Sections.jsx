// Secciones de la floristería — Hero, Catálogo, Por qué elegirnos, Testimonios, CTA
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, ShoppingBag } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { heroTitle, heroSubtitle, heroCTA, fadeIn, fadeInUp, staggerContainer, scaleIn, cardHover, viewportOnce, staggerSlow, floatAnim } from "../../styles/animations"

// Hero con imagen de fondo y elementos flotantes decorativos
export const Hero = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    {/* Imagen de fondo con zoom de entrada */}
    <motion.div className="absolute inset-0 z-0" initial={{ scale: 1.07 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: "easeOut" }}>
      <img src={content.hero.image} alt="Flores frescas" className="w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(110deg, rgba(45,74,62,0.88) 0%, rgba(45,74,62,0.6) 55%, rgba(45,74,62,0.25) 100%)" }} />
    </motion.div>

    {/* Pétalos flotantes decorativos */}
    {["top-20 right-20", "top-40 right-1/3", "bottom-32 right-16"].map((pos, i) => (
      <motion.div key={i} className={`absolute hidden lg:block ${pos} text-3xl select-none pointer-events-none`}
        animate={{ y: [0, -15, 0], rotate: [0, 10, -5, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
      >
        {["🌸", "🌷", "🌺"][i]}
      </motion.div>
    ))}

    {/* Contenido */}
    <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-10 w-full pt-20">
      <motion.div className="max-w-xl" initial="hidden" animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
      >
        {/* Eyebrow */}
        <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
          style={{ background: "rgba(201,169,110,0.2)", border: "1px solid rgba(201,169,110,0.4)" }}
        >
          <span style={{ color: "#c9a96e", fontSize: "13px" }}>✦</span>
          <span className="text-xs tracking-widest uppercase font-medium" style={{ color: "#c9a96e" }}>{content.hero.eyebrow}</span>
        </motion.div>

        {/* Título serif grande */}
        <motion.h1 variants={heroTitle}
          className="font-display font-semibold mb-5 leading-tight"
          style={{ fontSize: "clamp(3.5rem, 9vw, 7rem)", color: "#faf6f1", fontFamily: "'Cormorant Garamond', Georgia, serif", whiteSpace: "pre-line" }}
        >
          {content.hero.headline}
        </motion.h1>

        {/* Divisor dorado */}
        <motion.div variants={heroSubtitle} className="flex items-center gap-2 mb-5">
          <div className="h-px w-8" style={{ background: "#c9a96e" }} />
          <span style={{ color: "#c9a96e" }}>✿</span>
          <div className="h-px w-8" style={{ background: "#c9a96e" }} />
        </motion.div>

        {/* Subtítulo */}
        <motion.p variants={heroSubtitle} className="text-base md:text-lg leading-relaxed mb-8 italic"
          style={{ color: "rgba(250,246,241,0.7)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}
        >
          {content.hero.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={heroCTA} className="flex flex-col sm:flex-row gap-4 mb-10">
          <Link to="/catalogo"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-200"
            style={{ background: "#c9a96e", color: "#2d4a3e" }}
            onMouseEnter={e => e.currentTarget.style.background = "#b8935a"}
            onMouseLeave={e => e.currentTarget.style.background = "#c9a96e"}
          >
            {content.hero.cta.primary} <ArrowRight size={14} />
          </Link>
          <Link to="/pedidos"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-200"
            style={{ border: "2px solid rgba(250,246,241,0.35)", color: "#faf6f1" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#c9a96e"; e.currentTarget.style.color = "#c9a96e" }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(250,246,241,0.35)"; e.currentTarget.style.color = "#faf6f1" }}
          >
            {content.hero.cta.secondary}
          </Link>
        </motion.div>

        {/* Badge de entrega */}
        <motion.div variants={heroCTA}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
          style={{ background: "rgba(250,246,241,0.1)", border: "1px solid rgba(250,246,241,0.2)" }}
        >
          <span className="text-sm">{content.hero.badge}</span>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="flex flex-wrap gap-8 mt-14 pb-8 pt-8"
        style={{ borderTop: "1px solid rgba(201,169,110,0.2)" }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
      >
        {content.hero.stats.map((stat, i) => (
          <div key={i}>
            <div className="font-display text-3xl font-semibold" style={{ color: "#c9a96e", fontFamily: "'Cormorant Garamond', serif" }}>{stat.value}</div>
            <div className="text-xs tracking-wider uppercase mt-0.5" style={{ color: "rgba(250,246,241,0.4)" }}>{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
)

// Preview del catálogo — 4 productos más populares en cards polaroid
export const CatalogPreview = () => {
  const preview = content.catalog.slice(0, 4)
  return (
    <section className="py-24 md:py-28 pattern-leaf" style={{ background: "#faf6f1" }}>
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader eyebrow="Arreglos" title="Nuestra Colección" className="mb-0" />
          <Link to="/catalogo"
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase font-medium transition-colors duration-200"
            style={{ color: "#9a8778" }}
            onMouseEnter={e => e.currentTarget.style.color = "#2d4a3e"}
            onMouseLeave={e => e.currentTarget.style.color = "#9a8778"}
          >
            Ver todo <ArrowRight size={12} />
          </Link>
        </div>

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
        >
          {preview.map((product, i) => (
            <motion.div key={product.id} variants={scaleIn} whileHover={cardHover}
              className="card-polaroid group cursor-default"
              // Rotación alterna sutil — estilo polaroid auténtico
              style={{ transform: `rotate(${i % 2 === 0 ? -1 : 1}deg)` }}
              whileHover={{ rotate: 0, y: -8 }}
            >
              {/* Imagen */}
              <div className="relative overflow-hidden mb-3" style={{ height: "220px" }}>
                <motion.img src={product.image} alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.06 }} transition={{ duration: 0.5 }}
                />
                {product.popular && (
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold"
                    style={{ background: "#2d4a3e", color: "#faf6f1" }}
                  >✦ Popular</div>
                )}
              </div>

              {/* Texto polaroid */}
              <div className="px-2">
                <div className="occasion-badge mb-1 block" style={{ color: "#c9a96e" }}>{product.occasion}</div>
                <h3 className="font-display font-semibold text-base mb-1"
                  style={{ color: "#2d4a3e", fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-display text-lg font-semibold"
                    style={{ color: "#2d4a3e", fontFamily: "'Cormorant Garamond', serif" }}
                  >{product.price}</span>
                  <span className="text-[10px]" style={{ color: "#9a8778" }}>{product.priceNote}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Por qué elegirnos
export const WhyUs = () => (
  <section className="py-20 md:py-24 section-botanical">
    <div className="max-w-6xl mx-auto px-5 md:px-10">
      <SectionHeader eyebrow="Nuestra Promesa" title="¿Por Qué Elegirnos?" light align="center" />
      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
      >
        {content.whyUs.map((item, i) => (
          <motion.div key={i} variants={fadeInUp} className="text-center p-6"
            style={{ border: "1px solid rgba(201,169,110,0.15)" }}
            whileHover={{ borderColor: "rgba(201,169,110,0.4)", background: "rgba(201,169,110,0.05)" }}
            transition={{ duration: 0.2 }}
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="font-display font-semibold text-lg mb-2"
              style={{ color: "#faf6f1", fontFamily: "'Cormorant Garamond', serif" }}
            >{item.title}</h3>
            <p className="text-sm leading-relaxed italic"
              style={{ color: "rgba(250,246,241,0.55)", fontFamily: "'Cormorant Garamond', serif" }}
            >{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
)

// Testimonios
export const Testimonials = () => (
  <section className="py-24 md:py-28 pattern-leaf" style={{ background: "#f5ebe0" }}>
    <div className="max-w-5xl mx-auto px-5 md:px-10">
      <SectionHeader eyebrow="Reseñas" title="Lo Que Dicen Nuestros Clientes" />
      <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerSlow}
      >
        {content.testimonials.map((item) => (
          <motion.div key={item.id} variants={fadeInUp}
            className="p-7 rounded-2xl relative"
            style={{ background: "#ffffff", boxShadow: "0 4px 24px rgba(45,74,62,0.07)" }}
          >
            {/* Comilla decorativa */}
            <span className="absolute top-4 right-5 font-display text-6xl leading-none select-none"
              style={{ color: "rgba(201,169,110,0.12)", fontFamily: "'Cormorant Garamond', serif" }}
            >"</span>

            {/* Badge de ocasión */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4"
              style={{ background: "rgba(45,74,62,0.08)" }}
            >
              <span className="text-[11px] font-medium" style={{ color: "#2d4a3e" }}>{item.occasion}</span>
            </div>

            <p className="text-sm leading-relaxed mb-5 italic relative z-10"
              style={{ color: "#6b5c4e", fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}
            >
              "{item.text}"
            </p>

            <div className="h-px mb-4" style={{ background: "rgba(45,74,62,0.06)" }} />
            <div className="flex items-center gap-3">
              <img src={item.avatar} alt={item.name} className="w-9 h-9 rounded-full object-cover"
                style={{ border: "2px solid rgba(201,169,110,0.3)" }}
              />
              <div>
                <div className="text-sm font-semibold" style={{ color: "#2d4a3e" }}>{item.name}</div>
                <div className="text-xs" style={{ color: "#9a8778" }}>{item.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
)

// CTA de pedido
export const OrderCTA = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.order.whatsappMessage)}`
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: "#faf6f1" }}>
      <div className="absolute inset-0 pattern-leaf" />
      <div className="relative z-10 max-w-2xl mx-auto px-5 md:px-10 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportOnce} transition={{ duration: 0.6 }}>
          {/* Ornamento floral */}
          <div className="text-3xl mb-4">🌸</div>

          <h2 className="font-display font-semibold mb-3 leading-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#2d4a3e", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {content.order.headline}
          </h2>

          {/* Divisor dorado */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8" style={{ background: "linear-gradient(90deg, transparent, #c9a96e)" }} />
            <span style={{ color: "#c9a96e" }}>✿</span>
            <div className="h-px w-8" style={{ background: "linear-gradient(90deg, #c9a96e, transparent)" }} />
          </div>

          <p className="text-base italic mb-8 leading-relaxed"
            style={{ color: "#6b5c4e", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}
          >
            {content.order.subheadline}
          </p>

          <motion.a href={waUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-9 py-4 rounded-full text-sm font-bold text-white transition-all duration-200"
            style={{ background: "#25D366" }}
            whileHover={{ scale: 1.03, boxShadow: "0 8px 28px rgba(37,211,102,0.35)" }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            {content.order.cta}
          </motion.a>

          <p className="mt-4 text-xs italic" style={{ color: "#9a8778" }}>{content.order.note}</p>
        </motion.div>
      </div>
    </section>
  )
}
