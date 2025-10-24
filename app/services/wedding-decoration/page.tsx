import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

export default function WeddingDecorationPage() {
  const packages = [
    {
      name: "Essential Package",
      price: "$2,500",
      features: [
        "Bridal bouquet and boutonniere",
        "Ceremony arch decoration",
        "4 reception centerpieces",
        "Basic lighting setup",
        "Consultation and planning",
      ],
    },
    {
      name: "Premium Package",
      price: "$4,500",
      features: [
        "Bridal party bouquets (up to 6)",
        "Elaborate ceremony backdrop",
        "8 reception centerpieces",
        "Ambient lighting design",
        "Aisle decorations",
        "Lounge area setup",
        "Day-of coordination",
      ],
    },
    {
      name: "Luxury Package",
      price: "$7,500",
      features: [
        "Complete bridal party florals",
        "Custom ceremony installation",
        "Full reception transformation",
        "Professional lighting design",
        "Specialty linens and furniture",
        "Welcome area styling",
        "Full event coordination",
        "Complimentary consultation",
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
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Wedding Decoration</h1>
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Create the wedding of your dreams with our elegant floral arrangements, lighting, and venue styling.
                Every detail is crafted to reflect your unique love story and create unforgettable memories.
              </p>

              <Link href="/booking">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
                  Start Planning Your Wedding
                </Button>
              </Link>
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

      {/* Services Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">What We Include</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive wedding decoration services cover every aspect of your special day
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              { title: "Bridal Bouquets", desc: "Custom designed bouquets that complement your style" },
              { title: "Ceremony Backdrops", desc: "Stunning focal points for your vows" },
              { title: "Reception Centerpieces", desc: "Elegant table arrangements for your celebration" },
              { title: "Lighting Design", desc: "Ambient lighting to set the perfect mood" },
            ].map((service, index) => (
              <Card key={index} className="glass-card border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-lg mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Packages */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Wedding Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the perfect package for your dream wedding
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
                    <div className="text-3xl font-bold text-primary">{pkg.price}</div>
                    <p className="text-muted-foreground text-sm">Starting from</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href="/booking" className="block">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      Choose This Package
                    </Button>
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
