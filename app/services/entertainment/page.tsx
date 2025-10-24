import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Music, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

export default function EntertainmentPage() {
  const services = [
    { name: "DJ Services", desc: "Professional DJs for any music style" },
    { name: "Live Bands", desc: "Talented musicians for live performances" },
    { name: "Sound Systems", desc: "High-quality audio equipment" },
    { name: "Interactive Games", desc: "Fun activities to engage your guests" },
  ]

  const packages = [
    {
      name: "Basic Entertainment",
      price: "$500",
      features: [
        "4-hour DJ service",
        "Basic sound system",
        "Music playlist consultation",
        "Microphone for announcements",
        "Basic lighting setup",
      ],
    },
    {
      name: "Premium Experience",
      price: "$1,200",
      features: [
        "6-hour professional DJ",
        "Premium sound system",
        "Custom music curation",
        "Wireless microphones",
        "Dance floor lighting",
        "Photo booth integration",
        "MC services included",
      ],
    },
    {
      name: "Ultimate Entertainment",
      price: "$2,500",
      features: [
        "Full day entertainment",
        "Live band + DJ combo",
        "Professional sound engineer",
        "Complete lighting design",
        "Interactive entertainment",
        "Video projection setup",
        "Dedicated entertainment coordinator",
        "Custom performance requests",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                  <Music className="w-8 h-8 text-orange-600" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Entertainment</h1>
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Complete entertainment solutions including DJs, live music, and interactive experiences. We create the
                perfect atmosphere to keep your guests engaged and entertained.
              </p>

              <Link href="/booking">
                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3">
                  Book Entertainment
                </Button>
              </Link>
            </div>

            <div className="relative">
              <img
                src="/elegant-event-dj.png"
                alt="Elegant Event DJ"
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
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Entertainment Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional entertainment options to make your event unforgettable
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
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Entertainment Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Complete entertainment solutions for events of all sizes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`glass-card border-0 hover:shadow-2xl transition-all duration-300 ${index === 1 ? "ring-2 ring-orange-500" : ""}`}
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm">Contact us for personalized pricing</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-orange-600 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href="/booking" className="block">
                    <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">Plan This Package</Button>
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
