"use client"

import React from "react"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Lightbulb,
  Newspaper,
  Users,
  Calendar,
  Building2,
  Filter,
  X,
  ChevronRight,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface SearchResult {
  id: string
  type: "offering" | "news" | "community" | "event"
  title: string
  description: string
  slug: string
  image?: string
  metadata?: Record<string, unknown>
}

function SearchContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""

  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("all")
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery)
    }
  }, [initialQuery])

  async function performSearch(searchQuery: string) {
    if (!searchQuery.trim()) return

    setLoading(true)
    setSearched(true)
    const supabase = createClient()

    try {
      // Search offerings
      const { data: offerings } = await supabase
        .from("offerings")
        .select("id, title, description, slug, cover_image")
        .or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
        .limit(10)

      // Search news
      const { data: news } = await supabase
        .from("news_articles")
        .select("id, title, excerpt, slug, cover_image")
        .or(`title.ilike.%${searchQuery}%,excerpt.ilike.%${searchQuery}%`)
        .limit(10)

      // Search communities
      const { data: communities } = await supabase
        .from("communities")
        .select("id, name, description, slug, cover_image, member_count")
        .or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
        .limit(10)

      // Search events
      const { data: events } = await supabase
        .from("events")
        .select("id, title, description, slug, cover_image, start_date, location")
        .or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
        .limit(10)

      const allResults: SearchResult[] = [
        ...(offerings?.map((o) => ({
          id: o.id,
          type: "offering" as const,
          title: o.title,
          description: o.description || "",
          slug: o.slug,
          image: o.cover_image,
        })) || []),
        ...(news?.map((n) => ({
          id: n.id,
          type: "news" as const,
          title: n.title,
          description: n.excerpt || "",
          slug: n.slug,
          image: n.cover_image,
        })) || []),
        ...(communities?.map((c) => ({
          id: c.id,
          type: "community" as const,
          title: c.name,
          description: c.description || "",
          slug: c.slug,
          image: c.cover_image,
          metadata: { memberCount: c.member_count },
        })) || []),
        ...(events?.map((e) => ({
          id: e.id,
          type: "event" as const,
          title: e.title,
          description: e.description || "",
          slug: e.slug,
          image: e.cover_image,
          metadata: { date: e.start_date, location: e.location },
        })) || []),
      ]

      setResults(allResults)
    } catch (error) {
      console.error("Search error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    performSearch(query)
    // Update URL
    const url = new URL(window.location.href)
    url.searchParams.set("q", query)
    window.history.pushState({}, "", url)
  }

  const filteredResults =
    activeTab === "all"
      ? results
      : results.filter((r) => r.type === activeTab.slice(0, -1))

  const getResultIcon = (type: string) => {
    switch (type) {
      case "offering":
        return <Lightbulb className="h-5 w-5 text-primary" />
      case "news":
        return <Newspaper className="h-5 w-5 text-secondary" />
      case "community":
        return <Users className="h-5 w-5 text-accent" />
      case "event":
        return <Calendar className="h-5 w-5 text-primary" />
      default:
        return <Building2 className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getResultLink = (result: SearchResult) => {
    switch (result.type) {
      case "offering":
        return `/offerings/${result.slug}`
      case "news":
        return `/news/${result.slug}`
      case "community":
        return `/communities/${result.slug}`
      case "event":
        return `/events/${result.slug}`
      default:
        return "#"
    }
  }

  const resultCounts = {
    all: results.length,
    offerings: results.filter((r) => r.type === "offering").length,
    news: results.filter((r) => r.type === "news").length,
    communities: results.filter((r) => r.type === "community").length,
    events: results.filter((r) => r.type === "event").length,
  }

  const popularSearches = [
    "AI diagnostics",
    "Telemedicine",
    "Digital health",
    "Remote monitoring",
    "Healthcare AI",
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Search Header */}
        <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background py-12 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-6">
                Search HealthInnovate Hub
              </h1>
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search offerings, news, communities, and events..."
                  className="pl-12 pr-24 h-14 text-lg"
                />
                {query && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-24 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={() => setQuery("")}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Search
                </Button>
              </form>

              {/* Popular Searches */}
              {!searched && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <span className="text-sm text-muted-foreground">Popular:</span>
                  {popularSearches.map((term) => (
                    <Button
                      key={term}
                      variant="outline"
                      size="sm"
                      className="text-xs bg-transparent"
                      onClick={() => {
                        setQuery(term)
                        performSearch(term)
                      }}
                    >
                      {term}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Results */}
        <div className="container mx-auto px-4 py-8">
          {loading ? (
            <div className="max-w-3xl mx-auto space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="h-16 w-20 bg-muted rounded" />
                      <div className="flex-1 space-y-2">
                        <div className="h-5 bg-muted rounded w-3/4" />
                        <div className="h-4 bg-muted rounded w-full" />
                        <div className="h-4 bg-muted rounded w-1/2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : searched ? (
            <div className="max-w-3xl mx-auto">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">
                  {results.length > 0
                    ? `${results.length} results for "${query}"`
                    : `No results for "${query}"`}
                </h2>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>

              {results.length > 0 ? (
                <>
                  {/* Tabs */}
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
                    <TabsList>
                      <TabsTrigger value="all">
                        All ({resultCounts.all})
                      </TabsTrigger>
                      <TabsTrigger value="offerings" disabled={resultCounts.offerings === 0}>
                        Offerings ({resultCounts.offerings})
                      </TabsTrigger>
                      <TabsTrigger value="news" disabled={resultCounts.news === 0}>
                        News ({resultCounts.news})
                      </TabsTrigger>
                      <TabsTrigger value="communities" disabled={resultCounts.communities === 0}>
                        Communities ({resultCounts.communities})
                      </TabsTrigger>
                      <TabsTrigger value="events" disabled={resultCounts.events === 0}>
                        Events ({resultCounts.events})
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>

                  {/* Results List */}
                  <div className="space-y-4">
                    {filteredResults.map((result) => (
                      <Link key={`${result.type}-${result.id}`} href={getResultLink(result)}>
                        <Card className="hover:shadow-md hover:border-primary/30 transition-all group">
                          <CardContent className="pt-6">
                            <div className="flex gap-4">
                              <div className="h-16 w-20 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden flex-shrink-0 flex items-center justify-center">
                                {result.image ? (
                                  <Image
                                    src={result.image || "/placeholder.svg"}
                                    alt={result.title}
                                    fill
                                    className="object-cover"
                                  />
                                ) : (
                                  getResultIcon(result.type)
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <Badge variant="outline" className="text-xs capitalize">
                                    {result.type}
                                  </Badge>
                                </div>
                                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1 line-clamp-1">
                                  {result.title}
                                </h3>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                  {result.description}
                                </p>
                                {result.metadata && result.type === "event" && (
                                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                                    <Calendar className="h-3 w-3" />
                                    {new Date(result.metadata.date as string).toLocaleDateString()}
                                    {result.metadata.location && (
                                      <>
                                        <span>·</span>
                                        {result.metadata.location as string}
                                      </>
                                    )}
                                  </div>
                                )}
                                {result.metadata && result.type === "community" && (
                                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                                    <Users className="h-3 w-3" />
                                    {(result.metadata.memberCount as number)?.toLocaleString()} members
                                  </div>
                                )}
                              </div>
                              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Card className="p-12 text-center">
                  <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No results found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search terms or browse our categories
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button variant="outline" asChild>
                      <Link href="/offerings">Browse Offerings</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/news">Read News</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/communities">Join Communities</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/events">Discover Events</Link>
                    </Button>
                  </div>
                </Card>
              )}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto text-center py-12">
              <Search className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Discover Healthcare Innovation
              </h2>
              <p className="text-muted-foreground mb-8">
                Search across offerings, news, communities, and events to find what you need.
              </p>
              <div className="grid md:grid-cols-4 gap-4">
                <Link href="/offerings">
                  <Card className="hover:shadow-md hover:border-primary/30 transition-all p-6">
                    <Lightbulb className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground">Offerings</h3>
                    <p className="text-sm text-muted-foreground">Browse solutions</p>
                  </Card>
                </Link>
                <Link href="/news">
                  <Card className="hover:shadow-md hover:border-secondary/30 transition-all p-6">
                    <Newspaper className="h-8 w-8 text-secondary mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground">News</h3>
                    <p className="text-sm text-muted-foreground">Latest updates</p>
                  </Card>
                </Link>
                <Link href="/communities">
                  <Card className="hover:shadow-md hover:border-accent/30 transition-all p-6">
                    <Users className="h-8 w-8 text-accent mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground">Communities</h3>
                    <p className="text-sm text-muted-foreground">Connect & discuss</p>
                  </Card>
                </Link>
                <Link href="/events">
                  <Card className="hover:shadow-md hover:border-primary/30 transition-all p-6">
                    <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground">Events</h3>
                    <p className="text-sm text-muted-foreground">Join & learn</p>
                  </Card>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="animate-pulse space-y-6 max-w-2xl mx-auto">
            <div className="h-14 bg-muted rounded-lg" />
            <div className="h-64 bg-muted rounded-lg" />
          </div>
        </main>
        <Footer />
      </div>
    }>
      <SearchContent />
    </Suspense>
  )
}
