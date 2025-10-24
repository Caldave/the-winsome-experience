import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Baby, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

export default function BabyShowersPage() {
  const themes = [
    { name: "Garden Party", desc: "Fresh florals and natural elements" },
    { name: "Storybook Theme", desc: "Favorite children's book characters" },
    { name: "Elegant Brunch", desc: "Sophisticated daytime celebration" },
    { name: "Gender Reveal", desc: "Exciting surprise announcements" },
  ]

  const packages = [
    {
      name: "Sweet Celebration",
      features: [
        "Themed decorations setup",
        "Baby shower games coordination",
        "Gift table arrangement",
        "Photo backdrop creation",
        "Basic catering coordination",
        "Party favor preparation",
      ],
    },
    {
      name: "Premium Shower",
      features: [
        "Complete venue transformation",
        "Custom theme development",
        "Professional game hosting",
        "Elegant table settings",
        "Specialty cake coordination",
        "Guest book station setup",
        "Photography coordination",
      ],
    },
    {
      name: "Luxury Experience",
      features: [
        "Full event planning service",
        "Custom invitation design",
        "Premium venue styling",
        "Professional entertainment",
        "Gourmet catering management",
        "Gift opening coordination",
        "Memory keepsake creation",
        "Complete cleanup service",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 to-yellow-50 dark:from-blue-950/20 dark:to-yellow-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <Baby className="w-8 h-8 text-blue-600" />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-foreground">Baby Showers</h1>
              </div>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Celebrate the upcoming arrival with beautifully planned baby shower celebrations. From intimate
                gatherings to elaborate parties, we create joyful experiences that honor this special milestone.
              </p>

              <Link href="/booking">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                  Plan Your Baby Shower
                </Button>
              </Link>
            </div>

            <div className="relative">
              <img
                src="/twe 36.jpg"
                alt="Elegant Baby Shower"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Popular Baby Shower Themes</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from our favorite themes or let us create something unique for you
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {themes.map((theme, index) => (
              <Card key={index} className="glass-card border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-lg mb-3">{theme.name}</h3>
                  <p className="text-muted-foreground text-sm">{theme.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Packages */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Baby Shower Planning Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive planning services for your special celebration
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`glass-card border-0 hover:shadow-2xl transition-all duration-300 ${index === 1 ? "ring-2 ring-blue-500" : ""}`}
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                    <p className="text-muted-foreground text-sm">Contact us for personalized pricing</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-blue-600 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href="/booking" className="block">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Plan This Package</Button>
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
