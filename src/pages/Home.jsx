// ============================================================
// PÁGINAS DE LA FLORISTERÍA
// ============================================================
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { content } from "../data/content"
import { pageTransition, staggerContainer, scaleIn, fadeInUp, viewportOnce } from "../styles/animations"
import { Hero, CatalogPreview, WhyUs, Testimonials, OrderCTA } from "../components/sections/Sections"
import SectionHeader from "../components/ui/SectionHeader"

// --- HOME ---
export const Home = () => (
  <motion.main initial="initial" animate="animate" exit="exit" variants={pageTransition}>
    <Hero />
    <CatalogPreview />
    <WhyUs />
    <Testimonials />
    <OrderCTA />
  </motion.main>
)
export default Home
