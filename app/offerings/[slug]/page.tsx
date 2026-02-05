import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Metadata } from "next"
import { 
  ArrowLeft, 
  Star, 
  Building2, 
  ExternalLink, 
  Globe, 
  Heart, 
  Share2,
  CheckCircle2,
  Clock
} from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { OfferingReviews } from "@/components/offerings/offering-reviews"

interface PageProps {
  params: Promise<{ slug: string }>
}

async function getOffering(slug: string) {
  const supabase = await createClient()
  
  const { data } = await supabase
    .from("offerings")
    .select(`
      *,
      category:categories(*),
      institution:institutions(*),
      provider:profiles(*)
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .single()
  
  return data
}

async function getReviews(offeringId: string) {
  const supabase = await createClient()
  
  const { data } = await supabase
    .from("reviews")
    .select(`
      *,
      user:profiles(*)
    `)
    .eq("offering_id", offeringId)
    .order("created_at", { ascending: false })
    .limit(10)
  
  return data || []
}

async function getRelatedOfferings(categoryId: string, currentId: string) {
  const supabase = await createClient()
  
  const { data } = await supabase
    .from("offerings")
    .select(`
      *,
      category:categories(*),
      institution:institutions(*)
    `)
    .eq("category_id", categoryId)
    .neq("id", currentId)
    .eq("status", "published")
    .limit(3)
  
  return data || []
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const offering = await getOffering(slug)
  
  if (!offering) {
    return { title: "Offering Not Found" }
  }

  return {
    title: offering.title,
    description: offering.description || `Discover ${offering.title} on HealthInnovate Hub`,
  }
}

const pricingLabels: Record<string, string> = {
  free: "Free",
  freemium: "Freemium",
  paid: "Paid",
  subscription: "Subscription",
  contact: "Contact for Pricing",
}

export default async function OfferingDetailPage({ params }: PageProps) {
  const { slug } = await params
  const offering = await getOffering(slug)

  if (!offering) {
    notFound()
  }

  const [reviews, relatedOfferings] = await Promise.all([
    getReviews(offering.id),
    offering.category_id ? getRelatedOfferings(offering.category_id, offering.id) : [],
  ])

  // Calculate average rating from reviews
  const avgRating = reviews.length > 0
    ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
    : null

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-muted/30 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <Link 
              href="/offerings" 
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to offerings
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-8 lg:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Image */}
                <div className="aspect-video relative rounded-xl overflow-hidden bg-muted">
                  {offering.image_url ? (
                    <Image
                      src={offering.image_url || "/placeholder.svg"}
                      alt={offering.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
                      <Building2 className="h-16 w-16 text-primary/30" />
                    </div>
                  )}
                </div>

                {/* Title and Meta */}
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {offering.category && (
                      <Badge className="bg-primary/10 text-primary">
                        {offering.category.name}
                      </Badge>
                    )}
                    {offering.featured && (
                      <Badge className="bg-accent text-accent-foreground">Featured</Badge>
                    )}
                  </div>
                  
                  <h1 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
                    {offering.title}
                  </h1>

                  {offering.institution && (
                    <div className="mt-4 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                        {offering.institution.logo_url ? (
                          <Image
                            src={offering.institution.logo_url || "/placeholder.svg"}
                            alt={offering.institution.name}
                            width={40}
                            height={40}
                            className="rounded-lg"
                          />
                        ) : (
                          <Building2 className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground">{offering.institution.name}</span>
                          {offering.institution.verified && (
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                          )}
                        </div>
                        {offering.institution.website && (
                          <a 
                            href={offering.institution.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-muted-foreground hover:text-primary"
                          >
                            Visit website
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-medium text-foreground">
                        {avgRating?.toFixed(1) || "N/A"}
                      </span>
                      <span>({reviews.length} reviews)</span>
                    </div>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      Added {formatDistanceToNow(new Date(offering.created_at), { addSuffix: true })}
                    </span>
                  </div>
                </div>

                {/* Tabs Content */}
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="w-full justify-start">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-6">
                    <div className="prose prose-gray max-w-none">
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {offering.description}
                      </p>
                      {offering.long_description && (
                        <div className="mt-6 text-foreground whitespace-pre-wrap">
                          {offering.long_description}
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="reviews" className="mt-6">
                    <OfferingReviews reviews={reviews} offeringId={offering.id} />
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-20 space-y-6">
                  {/* Pricing Card */}
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">Pricing</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-foreground">
                          {offering.price_range || pricingLabels[offering.pricing_model]}
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        {offering.website && (
                          <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                            <a href={offering.website} target="_blank" rel="noopener noreferrer">
                              <Globe className="h-4 w-4 mr-2" />
                              Visit Website
                              <ExternalLink className="h-4 w-4 ml-2" />
                            </a>
                          </Button>
                        )}
                        <Button variant="outline" className="w-full bg-transparent">
                          <Heart className="h-4 w-4 mr-2" />
                          Save to Favorites
                        </Button>
                        <Button variant="ghost" className="w-full">
                          <Share2 className="h-4 w-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Related Offerings */}
                  {relatedOfferings.length > 0 && (
                    <Card className="border-border">
                      <CardHeader>
                        <CardTitle className="text-lg">Related Offerings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {relatedOfferings.map((related) => (
                          <Link 
                            key={related.id} 
                            href={`/offerings/${related.slug}`}
                            className="block group"
                          >
                            <div className="flex gap-3">
                              <div className="w-16 h-16 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                                {related.image_url ? (
                                  <Image
                                    src={related.image_url || "/placeholder.svg"}
                                    alt={related.title}
                                    width={64}
                                    height={64}
                                    className="object-cover w-full h-full"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-primary/5">
                                    <Building2 className="h-6 w-6 text-primary/30" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                                  {related.title}
                                </h4>
                                {related.institution && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {related.institution.name}
                                  </p>
                                )}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
