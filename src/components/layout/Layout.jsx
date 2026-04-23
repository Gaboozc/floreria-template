// Navbar floristería — crema con verde botánico
import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { PlaceholderLogo } from "../ui/PlaceholderLogo"
import { content } from "../../data/content"

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: "#faf6f1",
          boxShadow: scrolled ? "0 2px 20px rgba(45,74,62,0.08)" : "none",
          borderBottom: scrolled ? "1px solid rgba(45,74,62,0.08)" : "1px solid transparent",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10">
          <div className="flex items-center justify-between h-16 md:h-18">
            <Link to="/"><PlaceholderLogo size="sm" /></Link>

            {/* Links desktop */}
            <div className="hidden md:flex items-center gap-7">
              {content.nav.links.map((link) => (
                <Link key={link.href} to={link.href}
                  className="text-xs tracking-[0.15em] uppercase transition-colors duration-200 relative font-medium"
                  style={{ color: location.pathname === link.href ? "#2d4a3e" : "#9a8778", fontFamily: "'Lato', sans-serif" }}
                >
                  {link.label}
                  {location.pathname === link.href && (
                    <motion.span layoutId="activeFlor" className="absolute -bottom-1 left-0 right-0 h-px" style={{ background: "#c9a96e" }} />
                  )}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link to="/pedidos"
                className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full text-xs tracking-widest uppercase font-bold text-white transition-all duration-200"
                style={{ background: "#2d4a3e" }}
                onMouseEnter={e => e.currentTarget.style.background = "#4a7c6f"}
                onMouseLeave={e => e.currentTarget.style.background = "#2d4a3e"}
              >
                {content.nav.ctaText}
              </Link>
              <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ color: "#2d4a3e" }}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Menú móvil */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8"
            style={{ background: "#faf6f1" }}
          >
            {content.nav.links.map((link, i) => (
              <motion.div key={link.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                <Link to={link.href} className="font-display text-3xl font-semibold"
                  style={{ color: location.pathname === link.href ? "#2d4a3e" : "#9a8778", fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.32 }}>
              <Link to="/pedidos" className="px-8 py-3 rounded-full text-sm font-bold text-white"
                style={{ background: "#2d4a3e" }}
              >{content.nav.ctaText}</Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// Footer botánico oscuro
export const Footer = () => (
  <footer style={{ background: "#2d4a3e", borderTop: "2px solid #c9a96e" }}>
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

        {/* Logo y descripción */}
        <div>
          <PlaceholderLogo size="sm" light className="mb-4" />
          <p className="text-sm leading-relaxed mb-4 italic" style={{ color: "rgba(250,246,241,0.5)", fontFamily: "'Cormorant Garamond', serif" }}>
            {content.business.description}
          </p>
          <p className="text-xs font-medium" style={{ color: "#c9a96e" }}>🚚 {content.business.delivery}</p>
          <div className="flex gap-3 mt-4">
            {[content.business.social.instagram, content.business.social.facebook, content.business.social.tiktok].filter(Boolean).map((href, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200"
                style={{ border: "1px solid rgba(201,169,110,0.3)", color: "rgba(250,246,241,0.4)" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#c9a96e"; e.currentTarget.style.color = "#c9a96e" }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.3)"; e.currentTarget.style.color = "rgba(250,246,241,0.4)" }}
              >
                <span style={{ fontSize: "11px" }}>{["IG", "FB", "TT"][i]}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Navegación */}
        <div>
          <h4 className="text-[10px] tracking-[0.25em] uppercase mb-5 font-bold" style={{ color: "#c9a96e" }}>Navegación</h4>
          <ul className="space-y-2.5">
            {content.nav.links.map(link => (
              <li key={link.href}>
                <Link to={link.href} className="text-sm transition-colors duration-200"
                  style={{ color: "rgba(250,246,241,0.45)" }}
                  onMouseEnter={e => e.target.style.color = "#c9a96e"}
                  onMouseLeave={e => e.target.style.color = "rgba(250,246,241,0.45)"}
                >{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Ocasiones */}
        <div>
          <h4 className="text-[10px] tracking-[0.25em] uppercase mb-5 font-bold" style={{ color: "#c9a96e" }}>Ocasiones</h4>
          <ul className="space-y-2">
            {content.occasions.slice(1).map(o => (
              <li key={o.id} className="flex items-center gap-2 text-sm" style={{ color: "rgba(250,246,241,0.45)" }}>
                <span>{o.icon}</span>{o.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="text-[10px] tracking-[0.25em] uppercase mb-5 font-bold" style={{ color: "#c9a96e" }}>Contacto</h4>
          <ul className="space-y-3 text-sm" style={{ color: "rgba(250,246,241,0.45)" }}>
            <li>📍 {content.business.address}, {content.business.city}</li>
            <li>📞 {content.business.phone}</li>
            <li>✉️ {content.business.email}</li>
            <li>🕐 {content.business.hours.weekdays}</li>
            <li>🕐 {content.business.hours.sunday}</li>
          </ul>
        </div>
      </div>

      <div className="h-px mb-5" style={{ background: "rgba(201,169,110,0.15)" }} />
      <div className="flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-xs" style={{ color: "rgba(250,246,241,0.2)" }}>{content.footer.copyright}</p>
        <a href={content.footer.creditUrl} target="_blank" rel="noopener noreferrer"
          className="text-xs transition-colors duration-200" style={{ color: "rgba(250,246,241,0.2)" }}
          onMouseEnter={e => e.target.style.color = "#c9a96e"}
          onMouseLeave={e => e.target.style.color = "rgba(250,246,241,0.2)"}
        >{content.footer.credit}</a>
      </div>
    </div>
  </footer>
)

// Botón flotante WhatsApp
export const WhatsAppButton = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(content.order.whatsappMessage)}`
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div className="absolute inset-0 rounded-full" style={{ background: "rgba(37,211,102,0.25)" }}
        animate={{ scale: [1, 1.6, 1.6], opacity: [0.5, 0, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.a href={waUrl} target="_blank" rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg"
        style={{ background: "#25D366" }}
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
        aria-label="Pedir flores por WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </motion.a>
    </div>
  )
}
