"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"
import type { NewsArticle } from "@/lib/types/database"
import { ArrowRight, Calendar, User, Clock } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export function LatestNews() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchArticles = async () => {
      const { data } = await supabase
        .from("news_articles")
        .select(`
          *,
          author:profiles(*),
          category:categories(*)
        `)
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(4)
      
      if (data) setArticles(data)
      setLoading(false)
    }
    fetchArticles()
  }, [supabase])

  if (loading) {
    return (
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-48 mb-4" />
            <div className="h-4 bg-muted rounded w-72 mb-12" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-96 bg-muted rounded-xl" />
              <div className="space-y-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-28 bg-muted rounded-xl" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Placeholder articles if none exist
  const displayArticles = articles.length > 0 ? articles : [
    {
      id: "1",
      title: "FDA Approves Revolutionary AI-Assisted Diagnostic Tool",
      slug: "fda-approves-ai-diagnostic",
      excerpt: "A groundbreaking AI system receives FDA clearance, promising to transform how physicians diagnose complex conditions.",
      image_url: null,
      published_at: new Date().toISOString(),
      category: { name: "Regulatory", slug: "regulatory" },
      author: { full_name: "Dr. Sarah Chen" },
    },
    {
      id: "2",
      title: "The Rise of Digital Therapeutics in Mental Health Care",
      slug: "digital-therapeutics-mental-health",
      excerpt: "How prescription digital therapeutics are changing the landscape of mental health treatment.",
      image_url: null,
      published_at: new Date(Date.now() - 86400000).toISOString(),
      category: { name: "Digital Health", slug: "digital-health" },
      author: { full_name: "Michael Torres" },
    },
    {
      id: "3",
      title: "Telemedicine Adoption Reaches New Milestone",
      slug: "telemedicine-adoption-milestone",
      excerpt: "New data reveals unprecedented growth in virtual healthcare visits across all demographics.",
      image_url: null,
      published_at: new Date(Date.now() - 172800000).toISOString(),
      category: { name: "Telemedicine", slug: "telemedicine" },
      author: { full_name: "Emily Rodriguez" },
    },
    {
      id: "4",
      title: "Interoperability Standards Update: What Providers Need to Know",
      slug: "interoperability-standards-update",
      excerpt: "The latest developments in healthcare data interoperability and what they mean for your organization.",
      image_url: null,
      published_at: new Date(Date.now() - 259200000).toISOString(),
      category: { name: "Health IT", slug: "health-it" },
      author: { full_name: "James Park" },
    },
  ] as NewsArticle[]

  const featuredArticle = displayArticles[0]
  const sideArticles = displayArticles.slice(1)

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Latest News</h2>
            <p className="mt-2 text-muted-foreground">
              Stay informed with the latest healthcare innovation news
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/news">
              All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Article */}
          {featuredArticle && (
            <Card className="group overflow-hidden bg-card hover:shadow-lg transition-all duration-300 border-border hover:border-primary/30">
              <Link href={`/news/${featuredArticle.slug}`}>
                <div className="aspect-[16/10] relative bg-muted overflow-hidden">
                  {featuredArticle.image_url ? (
                    <Image
                      src={featuredArticle.image_url || "/placeholder.svg"}
                      alt={featuredArticle.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <Calendar className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                  )}
                  {featuredArticle.category && (
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                      {featuredArticle.category.name}
                    </Badge>
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {featuredArticle.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground line-clamp-3">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                    {featuredArticle.author && (
                      <span className="flex items-center gap-1.5">
                        <User className="h-4 w-4" />
                        {featuredArticle.author.full_name}
                      </span>
                    )}
                    {featuredArticle.published_at && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        {formatDistanceToNow(new Date(featuredArticle.published_at), { addSuffix: true })}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Link>
            </Card>
          )}

          {/* Side Articles */}
          <div className="flex flex-col gap-4">
            {sideArticles.map((article) => (
              <Card key={article.id} className="group overflow-hidden bg-card hover:shadow-md transition-all duration-300 border-border hover:border-primary/30">
                <Link href={`/news/${article.slug}`} className="flex gap-4 p-4">
                  <div className="w-28 h-28 flex-shrink-0 rounded-lg bg-muted overflow-hidden relative">
                    {article.image_url ? (
                      <Image
                        src={article.image_url || "/placeholder.svg"}
                        alt={article.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-primary/50" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    {article.category && (
                      <Badge variant="secondary" className="mb-2 text-xs bg-primary/10 text-primary">
                        {article.category.name}
                      </Badge>
                    )}
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                      {article.author && (
                        <span>{article.author.full_name}</span>
                      )}
                      {article.published_at && (
                        <span>{formatDistanceToNow(new Date(article.published_at), { addSuffix: true })}</span>
                      )}
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
