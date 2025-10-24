import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

export default function AnniversaryPlanningPage() {
  const services = [
    { name: "Milestone Celebrations", desc: "Special planning for significant anniversaries" },
    { name: "Romantic Dinners", desc: "Intimate dining experiences for couples" },
    { name: "Memory Lane Themes", desc: "Recreating your special moments" },
    { name: "Surprise Planning", desc: "Secret celebrations to surprise your partner" },
  ]

  const packages = [
    {
      name: "Intimate Celebration",
      features: [
        "Romantic venue decoration",
        "Personalized memory displays",
        "Custom floral arrangements",
        "Professional photography session",
        "Anniversary cake coordination",
        "Music playlist curation",
      ],
    },
    {
      name: "Grand Anniversary",
      features: [
        "Full venue transformation",
        "Multi-generational planning",
        "Professional entertainment",
        "Catering coordination",
        "Guest accommodation assistance",
        "Anniversary video montage",
        "Full event coordination",
      ],
    },
    {
      name: "Surprise Celebration",
      features: [
        "Secret planning coordination",
        "Guest invitation management",
        "Surprise reveal planning",
        "Custom anniversary gifts",
        "Memory book creation",
        "Professional documentation",
        "Complete discretion guaranteed",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/20 dark:to-pink-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                  <Heart className="w-8 h-8 text-rose-600" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Anniversary Planning</h1>
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Celebrate your love story with beautifully planned anniversary celebrations. From intimate romantic
                dinners to grand milestone celebrations, we create memorable experiences that honor your journey
                together.
              </p>

              <Link href="/booking">
                <Button size="lg" className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3">
                  Plan Your Anniversary
                </Button>
              </Link>
            </div>

            <div className="relative">
              <img
                src="/Anniversary.jpg"
                alt="Romantic Anniversary Dinner"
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
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Anniversary Planning Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Thoughtful planning services to make your anniversary unforgettable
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
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Anniversary Planning Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive planning services to celebrate your love story
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`glass-card border-0 hover:shadow-2xl transition-all duration-300 ${index === 1 ? "ring-2 ring-rose-500" : ""}`}
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm">Contact us for personalized pricing</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-rose-600 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href="/booking" className="block">
                    <Button className="w-full bg-rose-600 hover:bg-rose-700 text-white">Plan This Package</Button>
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
