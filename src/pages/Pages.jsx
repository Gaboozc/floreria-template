// Página de catálogo completo con filtros por ocasión
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { content } from "../data/content"
import { pageTransition, staggerContainer, scaleIn, fadeInUp, viewportOnce } from "../styles/animations"
import { OrderCTA } from "../components/sections/Sections"
import SectionHeader from "../components/ui/SectionHeader"

export const CatalogoPage = () => {
  const [activeOccasion, setActiveOccasion] = useState("Todas")

  // Filtrar productos según la ocasión seleccionada
  const filtered = activeOccasion === "Todas"
    ? content.catalog
    : content.catalog.filter(p => p.occasion === activeOccasion)

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>

      {/* Banner */}
      <div className="pt-24 pb-12 section-botanical pattern-leaf relative">
        <div className="max-w-6xl mx-auto px-5 md:px-10 text-center">
          <div className="text-3xl mb-3">🌸</div>
          <h1 className="font-display font-semibold"
            style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)", color: "#faf6f1", fontFamily: "'Cormorant Garamond', serif" }}
          >
            Catálogo
          </h1>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="h-px w-8" style={{ background: "linear-gradient(90deg, transparent, #c9a96e)" }} />
            <span style={{ color: "#c9a96e" }}>✿</span>
            <div className="h-px w-8" style={{ background: "linear-gradient(90deg, #c9a96e, transparent)" }} />
          </div>
        </div>
      </div>

      {/* Filtros por ocasión */}
      <div className="sticky top-16 z-30 py-3 overflow-x-auto" style={{ background: "#faf6f1", borderBottom: "1px solid rgba(45,74,62,0.08)" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-10 flex gap-3 min-w-max">
          {content.occasions.map(occ => (
            <button key={occ.id}
              onClick={() => setActiveOccasion(occ.label === "Todas" ? "Todas" : occ.label)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap"
              style={{
                background: (occ.label === "Todas" ? "Todas" : occ.label) === activeOccasion ? "#2d4a3e" : "transparent",
                color: (occ.label === "Todas" ? "Todas" : occ.label) === activeOccasion ? "#faf6f1" : "#6b5c4e",
                border: "1px solid",
                borderColor: (occ.label === "Todas" ? "Todas" : occ.label) === activeOccasion ? "#2d4a3e" : "rgba(45,74,62,0.15)",
              }}
            >
              <span>{occ.icon}</span> {occ.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de productos */}
      <section className="py-14 pattern-leaf" style={{ background: "#faf6f1" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-10">
          <AnimatePresence mode="wait">
            <motion.div key={activeOccasion}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              initial="hidden" animate="visible" variants={staggerContainer}
            >
              {filtered.map((product, i) => (
                <motion.div key={product.id} variants={scaleIn}
                  className="card-polaroid group cursor-default"
                  style={{ transform: `rotate(${i % 2 === 0 ? -0.8 : 0.8}deg)` }}
                  whileHover={{ rotate: 0, y: -8 }}
                >
                  {/* Imagen */}
                  <div className="relative overflow-hidden mb-3" style={{ height: "240px" }}>
                    <motion.img src={product.image} alt={product.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }} transition={{ duration: 0.5 }}
                    />
                    {product.popular && (
                      <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                        style={{ background: "#2d4a3e", color: "#faf6f1" }}
                      >✦ Popular</div>
                    )}
                  </div>

                  {/* Contenido */}
                  <div className="px-2 pb-2">
                    <div className="occasion-badge mb-1 block" style={{ color: "#c9a96e" }}>{product.occasion}</div>
                    <h3 className="font-display font-semibold text-lg mb-1"
                      style={{ color: "#2d4a3e", fontFamily: "'Cormorant Garamond', serif" }}
                    >{product.name}</h3>
                    <p className="text-xs leading-relaxed mb-3" style={{ color: "#9a8778" }}>{product.description}</p>

                    <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(45,74,62,0.08)" }}>
                      <div>
                        <span className="font-display text-xl font-semibold"
                          style={{ color: "#2d4a3e", fontFamily: "'Cormorant Garamond', serif" }}
                        >{product.price}</span>
                        <p className="text-[10px]" style={{ color: "#9a8778" }}>{product.priceNote}</p>
                      </div>
                      <a href={`https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(`Hola, me interesa el arreglo "${product.name}". ¿Tienen disponibilidad?`)}`}
                        target="_blank" rel="noopener noreferrer"
                        className="px-4 py-2 rounded-full text-xs font-bold text-white transition-all duration-200"
                        style={{ background: "#2d4a3e" }}
                        onMouseEnter={e => e.currentTarget.style.background = "#4a7c6f"}
                        onMouseLeave={e => e.currentTarget.style.background = "#2d4a3e"}
                      >
                        Pedir
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <OrderCTA />
    </motion.div>
  )
}

// Página de galería — masonry de fotos de trabajos
export const GaleriaPage = () => (
  <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
    <div className="pt-24 pb-12 section-botanical pattern-leaf text-center">
      <div className="text-3xl mb-3">🌺</div>
      <h1 className="font-display font-semibold"
        style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)", color: "#faf6f1", fontFamily: "'Cormorant Garamond', serif" }}
      >
        {content.gallery.sectionTitle}
      </h1>
    </div>

    <section className="py-14 pattern-leaf" style={{ background: "#faf6f1" }}>
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <p className="text-center italic mb-10" style={{ color: "#6b5c4e", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>
          {content.gallery.sectionSubtitle}
        </p>
        {/* Grid masonry simulado */}
        <motion.div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
          initial="hidden" animate="visible" variants={staggerContainer}
        >
          {content.gallery.images.map((img, i) => (
            <motion.div key={img.id} variants={scaleIn} className="break-inside-avoid overflow-hidden group relative mb-4 card-polaroid">
              <motion.img src={img.url} alt={img.alt}
                className="w-full object-cover block"
                style={{ height: i % 3 === 0 ? "280px" : i % 3 === 1 ? "220px" : "250px" }}
                whileHover={{ scale: 1.03 }} transition={{ duration: 0.45 }}
              />
              <p className="text-center text-xs italic mt-2" style={{ color: "#9a8778", fontFamily: "'Cormorant Garamond', serif" }}>{img.alt}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
    <OrderCTA />
  </motion.div>
)

// Página de pedidos — proceso de compra y datos de contacto
export const PedidosPage = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.order.whatsappMessage)}`
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      <div className="pt-24 pb-12 section-botanical pattern-leaf text-center">
        <div className="text-3xl mb-3">💐</div>
        <h1 className="font-display font-semibold"
          style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)", color: "#faf6f1", fontFamily: "'Cormorant Garamond', serif" }}
        >
          Hacer Pedido
        </h1>
      </div>

      <section className="py-16 md:py-24 pattern-leaf" style={{ background: "#faf6f1" }}>
        <div className="max-w-5xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Pasos del pedido */}
            <div>
              <h2 className="font-display font-semibold text-3xl mb-3"
                style={{ color: "#2d4a3e", fontFamily: "'Cormorant Garamond', serif" }}
              >
                {content.order.headline}
              </h2>
              <div className="flex items-center gap-2 mb-5">
                <div className="h-px w-8" style={{ background: "linear-gradient(90deg, transparent, #c9a96e)" }} />
                <span style={{ color: "#c9a96e" }}>✿</span>
                <div className="h-px w-8" style={{ background: "linear-gradient(90deg, #c9a96e, transparent)" }} />
              </div>
              <p className="text-base italic mb-8 leading-relaxed"
                style={{ color: "#6b5c4e", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}
              >
                {content.order.subheadline}
              </p>

              {/* 3 pasos */}
              <div className="space-y-5 mb-10">
                {[
                  { n: "01", t: "Escríbenos por WhatsApp", d: "Cuéntanos la ocasión, tus colores favoritos, presupuesto y fecha de entrega." },
                  { n: "02", t: "Te enviamos opciones",    d: "En menos de 15 minutos te compartimos fotos de arreglos disponibles en tu presupuesto." },
                  { n: "03", t: "Confirma y listo",        d: "Una vez que eliges, confirmamos el pedido y coordinamos la entrega o recolección." },
                ].map(step => (
                  <div key={step.n} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs text-white"
                      style={{ background: "#2d4a3e" }}
                    >{step.n}</div>
                    <div>
                      <h4 className="font-semibold text-sm mb-0.5" style={{ color: "#2d4a3e" }}>{step.t}</h4>
                      <p className="text-xs leading-relaxed" style={{ color: "#6b5c4e" }}>{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>

              <motion.a href={waUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm font-bold text-white w-full justify-center"
                style={{ background: "#25D366" }}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                {content.order.cta}
              </motion.a>
              <p className="text-center text-xs italic mt-3" style={{ color: "#9a8778" }}>{content.order.note}</p>
            </div>

            {/* Datos de contacto */}
            <div className="p-8 rounded-2xl section-botanical">
              <h3 className="font-display font-semibold text-2xl mb-6"
                style={{ color: "#faf6f1", fontFamily: "'Cormorant Garamond', serif" }}
              >Encuéntranos</h3>
              {[
                { label: "Dirección",  val: `${content.business.address}, ${content.business.city}` },
                { label: "Teléfono",   val: content.business.phone },
                { label: "Email",      val: content.business.email },
                { label: "Lunes–Sáb",  val: content.business.hours.weekdays },
                { label: "Domingo",    val: content.business.hours.sunday },
                { label: "Entrega",    val: content.business.delivery },
              ].map(({ label, val }) => (
                <div key={label} className="py-3" style={{ borderBottom: "1px solid rgba(201,169,110,0.12)" }}>
                  <p className="text-[10px] tracking-widest uppercase mb-0.5 font-bold" style={{ color: "#c9a96e" }}>{label}</p>
                  <p className="text-sm italic" style={{ color: "rgba(250,246,241,0.6)", fontFamily: "'Cormorant Garamond', serif" }}>{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
