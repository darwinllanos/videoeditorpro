import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ProcessSection } from "@/components/process-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PortfolioSection />
      <section id="testimonios">
        <TestimonialsSection />
      </section>
      <section id="proceso">
        <ProcessSection />
      </section>
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
