"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Users, MessageSquare, TrendingUp, Plus, Globe, Lock } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Community } from "@/lib/types/database"

export default function CommunitiesPage() {
  const [communities, setCommunities] = useState<Community[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  useEffect(() => {
    async function fetchCommunities() {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("communities")
        .select("*")
        .order("member_count", { ascending: false })

      if (!error && data) {
        setCommunities(data)
      }
      setLoading(false)
    }
    fetchCommunities()
  }, [])

  const filteredCommunities = communities.filter((community) => {
    const matchesSearch =
      community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "public" && community.is_public) ||
      (activeTab === "private" && !community.is_public)
    return matchesSearch && matchesTab
  })

  const featuredCommunities = communities.slice(0, 3)
  const trendingTopics = [
    { name: "AI Diagnostics", count: 234 },
    { name: "Telemedicine", count: 189 },
    { name: "Digital Therapeutics", count: 156 },
    { name: "Remote Monitoring", count: 134 },
    { name: "Health Data", count: 98 },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-secondary/10 via-primary/5 to-background py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                Healthcare Innovation Communities
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                Connect with healthcare professionals, innovators, and industry experts.
                Share knowledge, discuss trends, and collaborate on the future of healthcare.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search communities..."
                    className="pl-10 h-12"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  <Plus className="h-5 w-5 mr-2" />
                  Create Community
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="border-b bg-card">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Active Communities</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">10K+</div>
                <div className="text-sm text-muted-foreground">Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">5K+</div>
                <div className="text-sm text-muted-foreground">Discussions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Active Engagement</div>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Featured Communities */}
              {!searchQuery && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Featured Communities</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {featuredCommunities.map((community) => (
                      <Link key={community.id} href={`/communities/${community.slug}`}>
                        <Card className="h-full hover:shadow-lg transition-all hover:border-primary/30 group overflow-hidden">
                          <div className="h-32 bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                            {community.cover_image && (
                              <Image
                                src={community.cover_image || "/placeholder.svg"}
                                alt={community.name}
                                fill
                                className="object-cover"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                            <Badge
                              className="absolute top-3 right-3"
                              variant={community.is_public ? "default" : "secondary"}
                            >
                              {community.is_public ? (
                                <><Globe className="h-3 w-3 mr-1" /> Public</>
                              ) : (
                                <><Lock className="h-3 w-3 mr-1" /> Private</>
                              )}
                            </Badge>
                          </div>
                          <CardHeader className="pb-2">
                            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {community.name}
                            </h3>
                          </CardHeader>
                          <CardContent className="pb-2">
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {community.description}
                            </p>
                          </CardContent>
                          <CardFooter className="pt-2">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {community.member_count?.toLocaleString() || 0}
                              </span>
                              <span className="flex items-center gap-1">
                                <MessageSquare className="h-4 w-4" />
                                {Math.floor(Math.random() * 500) + 100}
                              </span>
                            </div>
                          </CardFooter>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* All Communities */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    {searchQuery ? "Search Results" : "All Communities"}
                  </h2>
                  <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList>
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="public">Public</TabsTrigger>
                      <TabsTrigger value="private">Private</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                {loading ? (
                  <div className="grid md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                      <Card key={i} className="animate-pulse">
                        <CardHeader>
                          <div className="h-6 bg-muted rounded w-3/4" />
                        </CardHeader>
                        <CardContent>
                          <div className="h-4 bg-muted rounded w-full mb-2" />
                          <div className="h-4 bg-muted rounded w-2/3" />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : filteredCommunities.length === 0 ? (
                  <Card className="p-12 text-center">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No communities found</h3>
                    <p className="text-muted-foreground mb-4">
                      {searchQuery
                        ? "Try adjusting your search terms"
                        : "Be the first to create a community!"}
                    </p>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Community
                    </Button>
                  </Card>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {filteredCommunities.map((community) => (
                      <Link key={community.id} href={`/communities/${community.slug}`}>
                        <Card className="h-full hover:shadow-lg transition-all hover:border-primary/30 group">
                          <CardHeader className="pb-2">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                  <Users className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {community.name}
                                  </h3>
                                  <Badge
                                    variant={community.is_public ? "outline" : "secondary"}
                                    className="mt-1"
                                  >
                                    {community.is_public ? "Public" : "Private"}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="pb-2">
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {community.description}
                            </p>
                          </CardContent>
                          <CardFooter className="pt-2 flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {community.member_count?.toLocaleString() || 0} members
                              </span>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="opacity-0 group-hover:opacity-100 transition-opacity bg-transparent"
                            >
                              Join
                            </Button>
                          </CardFooter>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Trending Topics */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Trending Topics
                  </h3>
                </CardHeader>
                <CardContent className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <Link
                      key={topic.name}
                      href={`/communities?topic=${topic.name.toLowerCase().replace(" ", "-")}`}
                      className="flex items-center justify-between hover:text-primary transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-muted-foreground text-sm">#{index + 1}</span>
                        <span className="text-foreground">{topic.name}</span>
                      </span>
                      <span className="text-sm text-muted-foreground">{topic.count}</span>
                    </Link>
                  ))}
                </CardContent>
              </Card>

              {/* Community Guidelines */}
              <Card className="bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardHeader>
                  <h3 className="font-semibold text-foreground">Community Guidelines</h3>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>Be respectful and professional</p>
                  <p>Share knowledge and insights</p>
                  <p>Protect patient privacy</p>
                  <p>No promotional spam</p>
                </CardContent>
                <CardFooter>
                  <Link href="/guidelines" className="text-sm text-primary hover:underline">
                    Read full guidelines
                  </Link>
                </CardFooter>
              </Card>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Start Your Own Community</h3>
                  <p className="text-sm opacity-90 mb-4">
                    Have a topic you are passionate about? Create a community and connect with
                    like-minded professionals.
                  </p>
                  <Button variant="secondary" className="w-full bg-background text-foreground hover:bg-background/90">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
