import { Card, CardContent } from "@/components/ui/card"
import { Quote, Award, Heart, Star } from "lucide-react"

export function CeoSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold text-foreground mb-4 sm:mb-6 px-2">
            Meet Our{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">CEO</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            The visionary behind The Winsome Experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="glass-card border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative">
                  <img
                    src="/twe 21.jpg"
                    alt="Uchenna Amarachukwu Edoka - CEO"
                    className="w-full h-64 sm:h-80 lg:h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20"></div>
                </div>

                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="mb-6">
                    <Quote className="w-8 h-8 text-primary mb-4" />
                    <blockquote className="text-lg sm:text-xl text-muted-foreground italic leading-relaxed mb-6">
                      "Every event is an opportunity to create lasting memories. My passion is turning your dreams into
                      reality, one celebration at a time."
                    </blockquote>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Uchenna Amarachukwu Edoka</h3>
                      <p className="text-primary font-semibold text-lg">Founder & CEO</p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      With over 5 years of experience in event planning and a passion for creating extraordinary
                      experiences, Uchenna founded The Winsome Experience to bring joy and elegance to every
                      celebration. Her attention to detail and commitment to excellence has made her a trusted name in
                      the industry.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium">Certified Event Planner</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium">100+ Events Handled</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium">Award Winner</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
