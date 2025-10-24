import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Flower, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

export default function FloralDesignPage() {
  const services = [
    { name: "Fresh Flower Arrangements", desc: "Daily fresh blooms for any occasion" },
    { name: "Seasonal Designs", desc: "Arrangements that celebrate each season" },
    { name: "Custom Bouquets", desc: "Personalized bouquets for special moments" },
    { name: "Installation Art", desc: "Large-scale floral installations" },
  ]

  const packages = [
    {
      name: "Essential Florals",
      price: "$150",
      features: [
        "Small centerpiece arrangement",
        "Fresh seasonal flowers",
        "Basic design consultation",
        "Same-day delivery",
        "Care instructions included",
      ],
    },
    {
      name: "Premium Collection",
      price: "$350",
      features: [
        "Large statement arrangement",
        "Premium flower selection",
        "Custom color palette",
        "Designer vase included",
        "Professional styling",
        "Weekly refresh option",
      ],
    },
    {
      name: "Luxury Installation",
      price: "$750",
      features: [
        "Multiple arrangement pieces",
        "Exotic and rare flowers",
        "Complete design concept",
        "Premium containers",
        "Installation service",
        "Maintenance program",
        "Event coordination",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-green-50 to-pink-50 dark:from-green-950/20 dark:to-pink-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30">
                  <Flower className="w-8 h-8 text-green-600" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Floral Design</h1>
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Stunning floral arrangements that bring natural beauty and elegance to any occasion. Our expert florists
                create bespoke designs using the finest seasonal blooms.
              </p>

              <Link href="/booking">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                  Order Custom Florals
                </Button>
              </Link>
            </div>

            <div className="relative">
              <img
                src="/event-florals.png"
                alt="Event Florals"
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
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Our Floral Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From intimate arrangements to grand installations, we bring nature's beauty to life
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
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Floral Design Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Beautiful arrangements for every budget and occasion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`glass-card border-0 hover:shadow-2xl transition-all duration-300 ${index === 1 ? "ring-2 ring-green-500" : ""}`}
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm">Contact us for personalized pricing</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-green-600 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href="/booking" className="block">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Plan This Package</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
