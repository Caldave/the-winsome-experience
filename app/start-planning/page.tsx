import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Palette, Camera, Music, Utensils } from "lucide-react"
import Link from "next/link"

export default function StartPlanningPage() {
  const planningSteps = [
    {
      icon: <Calendar className="w-8 h-8 text-primary" />,
      title: "Initial Consultation",
      description: "We discuss your vision, budget, and timeline to understand your perfect event.",
    },
    {
      icon: <Palette className="w-8 h-8 text-primary" />,
      title: "Design & Planning",
      description: "Our team creates a detailed plan with themes, colors, and decoration concepts.",
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Vendor Coordination",
      description: "We handle all vendor communications and ensure everything runs smoothly.",
    },
    {
      icon: <Camera className="w-8 h-8 text-primary" />,
      title: "Event Execution",
      description: "On the day of your event, we manage every detail so you can enjoy the moment.",
    },
  ]

  const services = [
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Theme Design",
      description: "Custom themes tailored to your style",
    },
    {
      icon: <Utensils className="w-6 h-6" />,
      title: "Catering Coordination",
      description: "Partner with top local caterers",
    },
    {
      icon: <Music className="w-6 h-6" />,
      title: "Entertainment",
      description: "DJ, live music, and entertainment booking",
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Photography",
      description: "Professional event photography services",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-secondary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Start Planning Your{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Perfect Event
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                From intimate gatherings to grand celebrations, we will help you create unforgettable memories with our
                comprehensive event planning services.
              </p>
              <Link href="/booking-experience">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Get Started Today
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Planning Process */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Our Planning Process</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We follow a proven 4-step process to ensure your event exceeds expectations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {planningSteps.map((step, index) => (
                <Card
                  key={index}
                  className="glass-card border-0 text-center p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <CardContent className="pt-6">
                    <div className="mb-4 flex justify-center">{step.icon}</div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">What We Offer</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive event planning services to make your celebration perfect
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <Card
                  key={index}
                  className="glass-card border-0 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-primary">{service.icon}</div>
                      <h3 className="font-semibold text-foreground">{service.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Ready to Start Planning?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss your vision and create an event that exceeds your expectations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking-experience">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Book Consultation
                </Button>
              </Link>
              <Link href="/gallery">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full transition-all duration-300 bg-transparent"
                >
                  View Our Work
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
