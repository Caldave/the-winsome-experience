import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { CeoSection } from "@/components/ceo-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"
import { FloatingBookButton } from "@/components/floating-book-button"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CeoSection />
        <TestimonialsSection />
      </main>
      <Footer />
      <FloatingBookButton />
    </div>
  )
}
