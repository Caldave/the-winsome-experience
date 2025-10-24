import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

export default function CorporateEventsPage() {
  const eventTypes = [
    { name: "Product Launches", desc: "Showcase your new products with impact" },
    { name: "Conferences", desc: "Professional setups for knowledge sharing" },
    { name: "Team Building", desc: "Engaging environments for team bonding" },
    { name: "Award Ceremonies", desc: "Celebrate achievements in style" },
  ]

  const packages = [
    {
      name: "Professional Package",
      price: "$1,500",
      features: [
        "Basic brand integration",
        "Stage setup and backdrop",
        "Audio/visual equipment",
        "Registration area setup",
        "Professional coordination",
      ],
    },
    {
      name: "Executive Package",
      price: "$3,500",
      features: [
        "Complete brand integration",
        "Premium stage design",
        "Advanced A/V setup",
        "Networking lounge areas",
        "Catering coordination",
        "Full event management",
      ],
    },
    {
      name: "Enterprise Package",
      price: "$6,500",
      features: [
        "Custom brand experience",
        "Multi-stage configurations",
        "Professional lighting design",
        "VIP areas and hospitality",
        "Live streaming setup",
        "Dedicated event team",
        "Post-event analytics",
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
                  <Building className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Corporate Events</h1>
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Professional event planning for conferences, product launches, and corporate celebrations. We create
                impactful experiences that align with your brand and business objectives.
              </p>

              <Link href="/booking">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
                  Plan Your Corporate Event
                </Button>
              </Link>
            </div>

            <div className="relative">
              <img
                src="/corporate-event-setup.png"
                alt="Corporate Event Setup"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Event Types We Specialize In</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From intimate board meetings to large-scale conferences, we handle it all
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {eventTypes.map((event, index) => (
              <Card key={index} className="glass-card border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-lg mb-3">{event.name}</h3>
                  <p className="text-muted-foreground text-sm">{event.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Packages */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Corporate Event Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional solutions tailored to your business needs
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

                  <Link href="/booking" className="block">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      Plan This Package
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
