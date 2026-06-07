"use client"

import { motion } from "framer-motion"
import { Play, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      
      {/* Animated grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px]" />
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-primary font-medium">Disponible para nuevos proyectos</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Ayudo a creadores y empresas a convertir videos en{" "}
              <span className="text-primary">contenido que genera clientes</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Edición profesional que transforma tus ideas en contenido viral. 
              Más engagement, más alcance, más ventas.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-base px-8"
                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Hablemos de tu proyecto
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="gap-2 text-base border-border hover:bg-secondary"
                onClick={() => document.getElementById('portafolio')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Play className="w-4 h-4" />
                Ver mi trabajo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-bold text-foreground">+150</p>
                <p className="text-sm text-muted-foreground">Proyectos entregados</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">+50M</p>
                <p className="text-sm text-muted-foreground">Vistas generadas</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">98%</p>
                <p className="text-sm text-muted-foreground">Clientes satisfechos</p>
              </div>
            </div>
          </motion.div>

          {/* Video showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[9/16] max-w-sm mx-auto rounded-2xl overflow-hidden bg-card border border-border shadow-2xl shadow-primary/10">
              {/* Video placeholder with play button */}
              <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary flex items-center justify-center group cursor-pointer">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=700&fit=crop')] bg-cover bg-center opacity-60" />
                <div className="relative z-10 w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/30">
                  <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-xs text-foreground/80 font-medium">REEL</span>
                </div>
                <div className="px-2 py-1 rounded bg-background/50 backdrop-blur-sm">
                  <span className="text-xs text-foreground font-mono">00:30</span>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 p-4 rounded-xl bg-card border border-border shadow-xl"
            >
              <p className="text-2xl font-bold text-primary">2.5M</p>
              <p className="text-xs text-muted-foreground">Vistas en 24h</p>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-4 p-4 rounded-xl bg-card border border-border shadow-xl"
            >
              <p className="text-2xl font-bold text-foreground">+340%</p>
              <p className="text-xs text-muted-foreground">Engagement</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
