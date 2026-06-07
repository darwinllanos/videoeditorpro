"use client"

import { motion } from "framer-motion"
import { Play } from "lucide-react"
import { useState } from "react"

const portfolioItems = [
  {
    id: 1,
    title: "Lanzamiento de Producto",
    category: "Comercial",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=800&fit=crop",
    views: "1.2M",
  },
  {
    id: 2,
    title: "Reel Viral TikTok",
    category: "Redes Sociales",
    thumbnail: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&h=800&fit=crop",
    views: "3.5M",
  },
  {
    id: 3,
    title: "Documental Marca",
    category: "Branding",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=800&fit=crop",
    views: "890K",
  },
  {
    id: 4,
    title: "Contenido YouTube",
    category: "YouTube",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=800&fit=crop",
    views: "2.1M",
  },
  {
    id: 5,
    title: "Anuncio Publicitario",
    category: "Ads",
    thumbnail: "https://images.unsplash.com/photo-1579632652768-6cb9dcf85912?w=600&h=800&fit=crop",
    views: "5.2M",
  },
  {
    id: 6,
    title: "Video Corporativo",
    category: "Corporativo",
    thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=800&fit=crop",
    views: "450K",
  },
]

const categories = ["Todos", "Comercial", "Redes Sociales", "Branding", "YouTube", "Ads", "Corporativo"]

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("Todos")

  const filteredItems = activeCategory === "Todos" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory)

  return (
    <section id="portafolio" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Portafolio</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6 text-balance">
            Trabajos que han generado{" "}
            <span className="text-primary">millones de vistas</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Cada proyecto es una historia única. Aquí están algunos de los trabajos 
            que han ayudado a mis clientes a crecer.
          </p>
        </motion.div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-card cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.thumbnail})` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 transform scale-75 group-hover:scale-100 transition-transform">
                  <Play className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" />
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium mb-3">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.views} vistas</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
