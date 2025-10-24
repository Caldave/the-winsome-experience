import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Calendar, Heart } from "lucide-react"

export function AboutSection() {
  const stats = [
    { icon: Calendar, number: "100+", label: "Events Handled" },
    { icon: Users, number: "100+", label: "Happy Clients" },
    { icon: Award, number: "5+", label: "Years Experience" },
    { icon: Heart, number: "100%", label: "Satisfaction Rate" },
  ]

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold text-foreground mb-4 sm:mb-6 px-2">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              The Winsome Experience
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            With over 5 years of experience in creating magical moments, we specialize in transforming your vision into
            reality through exceptional event planning and coordination services.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground">Our Mission</h3>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              We believe every celebration deserves to be extraordinary. Our passionate team of designers and planners
              work tirelessly to bring your dreams to life, creating personalized experiences that reflect your unique
              style and vision.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              From intimate gatherings to grand celebrations, we handle every detail with precision and creativity,
              ensuring your event is not just memorable, but truly unforgettable.
            </p>
          </div>
          <div className="relative order-1 lg:order-2">
            <img
              src="/twe 11.jpg"
              alt="Our work"
              className="rounded-2xl shadow-2xl w-full h-auto max-h-96 object-cover"
            />
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 glass-card p-3 sm:p-4 rounded-xl">
              <p className="text-xs sm:text-sm font-semibold text-primary whitespace-nowrap">Award-Winning Team</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="glass-card border-0 text-center group hover:scale-105 transition-all duration-300"
            >
              <CardContent className="p-4 sm:p-6">
                <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-primary mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-1 sm:mb-2">
                  {stat.number}
                </h4>
                <p className="text-muted-foreground font-medium text-xs sm:text-sm lg:text-base">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
