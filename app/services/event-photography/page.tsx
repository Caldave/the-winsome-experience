import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

export default function EventPhotographyPage() {
  const services = [
    { name: "Event Photography", desc: "Professional coverage of your special moments" },
    { name: "Videography", desc: "Cinematic videos to relive your memories" },
    { name: "Photo Booths", desc: "Interactive fun for your guests" },
    { name: "Digital Galleries", desc: "Easy sharing and downloading of photos" },
  ]

  const packages = [
    {
      name: "Essential Coverage",
      price: "$800",
      features: [
        "4 hours of photography",
        "1 professional photographer",
        "100+ edited photos",
        "Online gallery access",
        "Basic photo editing",
      ],
    },
    {
      name: "Premium Package",
      price: "$1,500",
      features: [
        "8 hours of coverage",
        "2 professional photographers",
        "300+ edited photos",
        "Highlight video (3-5 min)",
        "Premium editing",
        "USB drive with all photos",
        "Print release included",
      ],
    },
    {
      name: "Luxury Experience",
      price: "$2,800",
      features: [
        "Full day coverage",
        "Lead photographer + assistant",
        "500+ edited photos",
        "Full ceremony & reception video",
        "Same-day highlight reel",
        "Premium album included",
        "Drone photography (if permitted)",
        "Engagement session included",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                  <Camera className="w-8 h-8 text-purple-600" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Event Photography</h1>
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Capture every precious moment with our professional photography and videography services. We specialize
                in creating timeless memories that you'll treasure forever.
              </p>

              <Link href="/booking">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                  Book Photography Session
                </Button>
              </Link>
            </div>

            <div className="relative">
              <img
                src="/wedding-photographer-in-action.png"
                alt="Wedding Photographer in Action"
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
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Photography Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive photography and videography solutions for every occasion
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
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Photography Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional photography services tailored to your event needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`glass-card border-0 hover:shadow-2xl transition-all duration-300 ${index === 1 ? "ring-2 ring-purple-500" : ""}`}
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm">Contact us for personalized pricing</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-purple-600 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href="/booking" className="block">
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">Plan This Package</Button>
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
