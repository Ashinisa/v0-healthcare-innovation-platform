"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"
import type { Offering } from "@/lib/types/database"
import { ArrowRight, Star, Building2, ExternalLink } from "lucide-react"

export function FeaturedOfferings() {
  const [offerings, setOfferings] = useState<Offering[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchOfferings = async () => {
      const { data } = await supabase
        .from("offerings")
        .select(`
          *,
          category:categories(*),
          institution:institutions(*)
        `)
        .eq("status", "published")
        .eq("featured", true)
        .order("created_at", { ascending: false })
        .limit(6)
      
      if (data) setOfferings(data)
      setLoading(false)
    }
    fetchOfferings()
  }, [supabase])

  const pricingLabels: Record<string, string> = {
    free: "Free",
    freemium: "Freemium",
    paid: "Paid",
    subscription: "Subscription",
    contact: "Contact for Pricing",
  }

  if (loading) {
    return (
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-64 mb-4" />
            <div className="h-4 bg-muted rounded w-96 mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-muted rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Show placeholder content if no offerings exist yet
  const displayOfferings = offerings.length > 0 ? offerings : [
    {
      id: "1",
      title: "AI-Powered Diagnostics Platform",
      slug: "ai-diagnostics",
      description: "Revolutionary AI system that helps healthcare providers diagnose conditions faster and more accurately.",
      category: { name: "Digital Health", slug: "digital-health" },
      institution: { name: "MedTech Innovations", verified: true },
      pricing_model: "subscription" as const,
      image_url: null,
      avg_rating: 4.8,
      review_count: 124,
    },
    {
      id: "2",
      title: "Remote Patient Monitoring Suite",
      slug: "remote-monitoring",
      description: "Comprehensive monitoring solution for chronic disease management and post-operative care.",
      category: { name: "Telemedicine", slug: "telemedicine" },
      institution: { name: "HealthConnect", verified: true },
      pricing_model: "subscription" as const,
      image_url: null,
      avg_rating: 4.6,
      review_count: 89,
    },
    {
      id: "3",
      title: "Blockchain Health Records",
      slug: "blockchain-records",
      description: "Secure, interoperable health records platform built on blockchain technology.",
      category: { name: "Health IT", slug: "health-it" },
      institution: { name: "SecureHealth Labs", verified: false },
      pricing_model: "contact" as const,
      image_url: null,
      avg_rating: 4.5,
      review_count: 56,
    },
  ] as Offering[]

  return (
    <section className="py-20 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Featured Offerings</h2>
            <p className="mt-2 text-muted-foreground">
              Discover the most innovative healthcare solutions on our platform
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/offerings">
              View All Offerings
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayOfferings.map((offering) => (
            <Card key={offering.id} className="group overflow-hidden bg-card hover:shadow-lg transition-all duration-300 border-border hover:border-primary/30">
              <Link href={`/offerings/${offering.slug}`}>
                {/* Image */}
                <div className="aspect-video relative bg-muted overflow-hidden">
                  {offering.image_url ? (
                    <Image
                      src={offering.image_url || "/placeholder.svg"}
                      alt={offering.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Building2 className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                  )}
                  {offering.category && (
                    <Badge className="absolute top-3 left-3 bg-card/90 text-foreground backdrop-blur-sm">
                      {offering.category.name}
                    </Badge>
                  )}
                </div>

                <CardContent className="p-5">
                  {/* Institution */}
                  {offering.institution && (
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-muted-foreground">{offering.institution.name}</span>
                      {offering.institution.verified && (
                        <Badge variant="secondary" className="text-xs px-1.5 py-0 bg-primary/10 text-primary">
                          Verified
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {offering.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {offering.description}
                  </p>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between">
                    {/* Rating */}
                    <div className="flex items-center gap-1.5">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="text-sm font-medium text-foreground">
                        {offering.avg_rating?.toFixed(1) || "N/A"}
                      </span>
                      {offering.review_count && (
                        <span className="text-sm text-muted-foreground">
                          ({offering.review_count})
                        </span>
                      )}
                    </div>

                    {/* Pricing */}
                    <Badge variant="outline" className="text-xs">
                      {pricingLabels[offering.pricing_model] || offering.pricing_model}
                    </Badge>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
