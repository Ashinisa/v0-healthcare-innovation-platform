"use client"

import Link from "next/link"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Offering } from "@/lib/types/database"
import { Star, Building2, ChevronLeft, ChevronRight, Inbox } from "lucide-react"

interface OfferingsGridProps {
  offerings: Offering[]
  page: number
  totalPages: number
}

const pricingLabels: Record<string, string> = {
  free: "Free",
  freemium: "Freemium",
  paid: "Paid",
  subscription: "Subscription",
  contact: "Contact",
}

export function OfferingsGrid({ offerings, page, totalPages }: OfferingsGridProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const goToPage = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString())
    if (newPage > 1) {
      params.set("page", newPage.toString())
    } else {
      params.delete("page")
    }
    router.push(`/offerings?${params.toString()}`)
  }

  if (offerings.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Inbox className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">No offerings found</h3>
        <p className="mt-2 text-muted-foreground">
          Try adjusting your search or filters to find what you're looking for.
        </p>
        <Button 
          variant="outline" 
          className="mt-4 bg-transparent"
          onClick={() => router.push("/offerings")}
        >
          Clear all filters
        </Button>
      </div>
    )
  }

  return (
    <div>
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {offerings.map((offering) => (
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
                {offering.featured && (
                  <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
                    Featured
                  </Badge>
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Previous page</span>
          </Button>
          
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .map((p, idx, arr) => (
                <div key={p} className="flex items-center">
                  {idx > 0 && arr[idx - 1] !== p - 1 && (
                    <span className="px-2 text-muted-foreground">...</span>
                  )}
                  <Button
                    variant={p === page ? "default" : "outline"}
                    size="icon"
                    onClick={() => goToPage(p)}
                    className={p === page ? "bg-primary text-primary-foreground" : ""}
                  >
                    {p}
                  </Button>
                </div>
              ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={() => goToPage(page + 1)}
            disabled={page >= totalPages}
          >
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Next page</span>
          </Button>
        </div>
      )}
    </div>
  )
}
