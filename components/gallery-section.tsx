"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryImages = [
    {
      src: "/twe 34.jpg",
      alt: "Grand Wedding Celebration",
      category: "Wedding",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%203.jpg-2hgVU9iNVOV6oyqIsq6zffudrXKibi.jpeg",
      alt: "Magical Birthday Celebration",
      category: "Birthday",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%209.jpg-FtmN4jnCLyukZaxgci1olJ41P52Yde.jpeg",
      alt: "Elegant Wedding",
      category: "Wedding",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%2010.jpg-oaajm96s6OCjyh0eKc3CixYSqljOQi.jpeg",
      alt: "Corporate Night",
      category: "Corporate",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%206.jpg-MvZQRdDva5yQ7CDWZ1WDfuDnjPXSPg.jpeg",
      alt: "Traditional Celebration with Vibrant Florals",
      category: "Traditional",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%205.jpg-CZJ0CcSHk2UGuWUjyi2LcAIqoWyBLW.jpeg",
      alt: "Outdoor Wedding Ceremony",
      category: "Wedding",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%202.jpg-EzB1JEdog7Oq1rJAMcICJ8ghea8vT1.jpeg",
      alt: "Corporate Gala",
      category: "Corporate",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%201.jpg-JsL9fH3kvFU0X2ip0jkaWL4XTyPPde.jpeg",
      alt: "Anniversary Celebration",
      category: "Anniversary",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%208.jpg-C5GdStXwEGn4zHzRGpkAMdVO0E9OX8.jpeg",
      alt: "Traditional Wedding Ceremony",
      category: "Wedding",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twe%204.jpg-9bO0YA6PTOic05Gd1ivQqYv0ue45T0.jpeg",
      alt: "Joyful Celebration Moments",
      category: "Celebration",
    },


    {
      src: "/twe 12.jpg",
      alt: "Lovely Wedding",
      category: "Wedding",
    },
    {
      src: "/twe 25.jpg",
      alt: "Beautiful Bride",
      category: "Wedding",
    },
    {
      src: "/twe 14.jpg",
      alt: "Handome Groom",
      category: "Wedding",
    },
    {
      src: "/twe 16.jpg",
      alt: "Joyful Celebration Moments",
      category: "Celebration",
    },
    {
      src: "/twe 17.jpg",
      alt: "Happy looking guests at a Birthday party",
      category: "Birthday",
    },
    {
      src: "/twe 18.jpg",
      alt: "Joyful Celebration Moments",
      category: "Celebration",
    },
    {
      src: "/twe 19.jpg",
      alt: "Gorgeous celebrating couple at their Anniversary party",
      category: "Anniversary",
    },
    {
      src: "/twe 26.jpg",
      alt: "Corporate Event",
      category: "Corporate",
    },



    {
      src: "/twe 27.jpg",
      alt: "Handsome groom",
      category: "Traditional",
    },
    {
      src: "/twe 28.jpg",
      alt: "Good looking couple on their wedding day",
      category: "Wedding",
    },
    {
      src: "/twe 31.jpg",
      alt: "Baby Shower Celebration",
      category: "Baby Shower",
    },
    {
      src: "/twe 29.jpg",
      alt: "Gorgeous Bride",
      category: "Wedding",
    },
    {
      src: "/twe 24.jpg",
      alt: "Traditional Marriage",
      category: "Traditional",
    },
    {
      src: "/twe 30.jpg",
      alt: "Couples on their wedding day",
      category: "Wedding",
    },
  ]

  const openLightbox = (index: number) => {
    setSelectedImage(index)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = "unset"
  }

  const navigateImage = (direction: "prev" | "next") => {
    if (selectedImage === null) return

    if (direction === "prev") {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1)
    } else {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1)
    }
  }

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Our{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Gallery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our portfolio of stunning events and see how we transform ordinary spaces into extraordinary
            experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <Card
              key={index}
              className="group cursor-pointer overflow-hidden border-0 glass-card hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              onClick={() => openLightbox(index)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="glass-card px-4 py-2 rounded-full">
                      <span className="text-white font-medium">View Image</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 left-4 glass-card px-3 py-1 rounded-full">
                  <span className="text-xs font-medium text-primary">{image.category}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={galleryImages[selectedImage].src || "/placeholder.svg"}
                alt={galleryImages[selectedImage].alt}
                className="max-w-full max-h-full object-contain rounded-lg"
              />

              {/* Close Button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 text-white hover:bg-white/20"
                onClick={closeLightbox}
              >
                <X className="w-6 h-6" />
              </Button>

              {/* Navigation Buttons */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                onClick={() => navigateImage("prev")}
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                onClick={() => navigateImage("next")}
              >
                <ChevronRight className="w-8 h-8" />
              </Button>

              {/* Image Info */}
              <div className="absolute bottom-4 left-4 glass-card p-4 rounded-lg">
                <h3 className="text-gray-900 font-semibold">{galleryImages[selectedImage].alt}</h3>
                <p className="text-gray-700 text-sm">{galleryImages[selectedImage].category}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
