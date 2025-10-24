"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Gift, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

export default function BirthdayPartiesPage() {
  const themes = [
    { name: "Princess Theme", age: "Ages 3-8", image: "/princess-party.png" },
    { name: "Superhero Adventure", age: "Ages 4-10", image: "/superhero-party.png" },
    { name: "Tropical Paradise", age: "All Ages", image: "/tropical-party.png" },
    { name: "Elegant Adult Celebration", age: "18+", image: "/adult-birthday.png" },
    
  ]

  const packages = [
    {
      name: "Basic Party",
      price: "$350",
      features: [
        "Themed decorations",
        "Balloon arrangements",
        "Table setup for 10 guests",
        "Basic backdrop",
        "2-hour setup",
      ],
    },
    {
      name: "Deluxe Party",
      price: "$650",
      features: [
        "Premium themed decorations",
        "Elaborate balloon displays",
        "Table setup for 20 guests",
        "Custom photo backdrop",
        "Party favors included",
        "4-hour event coordination",
      ],
    },
    {
      name: "Ultimate Celebration",
      price: "$1,200",
      features: [
        "Complete venue transformation",
        "Professional balloon installations",
        "Setup for 30+ guests",
        "Multiple photo opportunities",
        "Entertainment coordination",
        "Full-day event management",
        "Cleanup service included",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-secondary/10 to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-secondary/10">
                  <Gift className="w-8 h-8 text-secondary" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Birthday Parties</h1>
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Make every birthday special with themed decorations, custom setups, and memorable experiences. From
                children's fantasy themes to elegant adult celebrations, we create magical moments.
              </p>

              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-3"
                onClick={() =>
                  window.open(
                    "https://docs.google.com/forms/d/1TnhJ_G2zwQmrml31gloUE0bSVDu09r3UAPuOk2eUgLY/viewform",
                    "_blank",
                  )
                }
              >
                Plan Your Birthday Party
              </Button>
            </div>

            <div className="relative">
              <img
                src="/colorful-birthday-party.png"
                alt="Colorful Birthday Party"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Themes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Popular Themes</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from our most loved birthday party themes or let us create something custom
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {themes.map((theme, index) => (
              <Card
                key={index}
                className="glass-card border-0 hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={theme.image || "/placeholder.svg?height=200&width=300"}
                    alt={theme.name}
                    className="w-full h-48 object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-lg mb-2">{theme.name}</h3>
                  <p className="text-muted-foreground text-sm">{theme.age}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Packages */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Birthday Party Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Celebrate in style with our comprehensive party packages
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`glass-card border-0 hover:shadow-2xl transition-all duration-300 ${index === 1 ? "ring-2 ring-secondary" : ""}`}
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm">Contact us for personalized pricing</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-secondary mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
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
