"use client"

import { motion } from "framer-motion"
import { MessageSquare, Palette, Film, Rocket } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Conversación",
    description: "Hablamos sobre tu proyecto, objetivos y visión. Entiendo qué quieres comunicar y a quién quieres llegar.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Propuesta Creativa",
    description: "Te presento un concepto creativo con referencias visuales, estilo de edición y timeline del proyecto.",
  },
  {
    number: "03",
    icon: Film,
    title: "Producción",
    description: "Manos a la obra. Edito tu contenido con atención al detalle, efectos profesionales y música que impacta.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Entrega",
    description: "Recibes tu video optimizado para cada plataforma. Revisiones incluidas hasta que quedes 100% satisfecho.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Proceso</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6 text-balance">
            Así trabajamos{" "}
            <span className="text-primary">juntos</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Un proceso simple y efectivo para convertir tu idea en contenido que impacta.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-primary/50 to-transparent" />
              )}
              
              <div className="relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all group-hover:translate-y-[-4px]">
                {/* Number */}
                <span className="absolute -top-4 -right-2 text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                  {step.number}
                </span>
                
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
