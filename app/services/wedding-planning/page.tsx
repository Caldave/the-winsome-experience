"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

export default function WeddingPlanningPage() {
  const services = [
    { name: "Full Wedding Planning", desc: "Complete planning from start to finish" },
    { name: "Venue Selection", desc: "Finding the perfect location for your day" },
    { name: "Vendor Coordination", desc: "Managing all your wedding vendors" },
    { name: "Day-of Coordination", desc: "Ensuring everything runs smoothly" },
  ]

  const packages = [
    {
      name: "Essential Planning",
      features: [
        "Initial consultation and planning",
        "Venue selection assistance",
        "Vendor recommendations",
        "Timeline creation",
        "Budget management",
        "Day-of coordination",
      ],
    },
    {
      name: "Premium Planning",
      features: [
        "Full wedding planning service",
        "Unlimited consultations",
        "Complete vendor management",
        "Design and styling guidance",
        "Rehearsal coordination",
        "Wedding party coordination",
        "Emergency kit preparation",
      ],
    },
    {
      name: "Luxury Planning",
      features: [
        "Comprehensive wedding planning",
        "Custom design development",
        "Premium vendor sourcing",
        "Guest accommodation assistance",
        "Honeymoon planning support",
        "Wedding website creation",
        "Complete event management",
        "Post-wedding cleanup coordination",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Wedding Planning</h1>
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Plan the wedding of your dreams with our comprehensive planning services. From venue selection to day-of
                coordination, we handle every detail so you can focus on celebrating your love story.
              </p>

              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
                onClick={() =>
                  window.open(
                    "https://docs.google.com/forms/d/1TnhJ_G2zwQmrml31gloUE0bSVDu09r3UAPuOk2eUgLY/viewform",
                    "_blank",
                  )
                }
              >
                Start Planning Your Wedding
              </Button>
            </div>

            <div className="relative">
              <img
                src="/elegant-wedding-ceremony.png"
                alt="Elegant Wedding Ceremony"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Wedding Planning Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive planning services to make your wedding day perfect
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {services.map((service, index) => (
              <Card key={index} className="glass-card border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-lg mb-3">{service.name}</h3>
                  <p className="text-muted-foreground text-sm">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Packages */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Wedding Planning Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the perfect planning package for your dream wedding
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`glass-card border-0 hover:shadow-2xl transition-all duration-300 ${index === 1 ? "ring-2 ring-primary" : ""}`}
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm">Contact us for personalized pricing</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={() =>
                      window.open(
                        "https://docs.google.com/forms/d/1TnhJ_G2zwQmrml31gloUE0bSVDu09r3UAPuOk2eUgLY/viewform",
                        "_blank",
                      )
                    }
                  >
                    Plan This Package
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
