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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  Calendar,
  MapPin,
  Users,
  Clock,
  Video,
  Building2,
  Filter,
  ChevronRight,
  Bookmark,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Event } from "@/lib/types/database"

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [eventType, setEventType] = useState("all")
  const [timeFilter, setTimeFilter] = useState("upcoming")

  useEffect(() => {
    async function fetchEvents() {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("start_date", { ascending: true })

      if (!error && data) {
        setEvents(data)
      }
      setLoading(false)
    }
    fetchEvents()
  }, [])

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType =
      eventType === "all" ||
      (eventType === "virtual" && event.is_virtual) ||
      (eventType === "in-person" && !event.is_virtual)
    return matchesSearch && matchesType
  })

  const featuredEvents = filteredEvents.slice(0, 2)
  const upcomingEvents = filteredEvents.slice(2)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const eventCategories = [
    { name: "Conferences", count: 12 },
    { name: "Webinars", count: 24 },
    { name: "Workshops", count: 18 },
    { name: "Networking", count: 8 },
    { name: "Product Demos", count: 15 },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-accent/10 via-primary/5 to-background py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                Healthcare Innovation Events
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                Discover conferences, webinars, workshops, and networking opportunities.
                Connect with industry leaders and stay ahead of healthcare trends.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search events..."
                    className="pl-10 h-12"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Calendar className="h-5 w-5 mr-2" />
                  Submit Event
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="border-b bg-card sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-wrap items-center gap-4">
              <Tabs value={timeFilter} onValueChange={setTimeFilter}>
                <TabsList>
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                  <TabsTrigger value="this-week">This Week</TabsTrigger>
                  <TabsTrigger value="this-month">This Month</TabsTrigger>
                  <TabsTrigger value="past">Past Events</TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="flex items-center gap-2 ml-auto">
                <Select value={eventType} onValueChange={setEventType}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Event Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="virtual">Virtual</SelectItem>
                    <SelectItem value="in-person">In-Person</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Featured Events */}
              {!searchQuery && featuredEvents.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Featured Events</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {featuredEvents.map((event) => (
                      <Link key={event.id} href={`/events/${event.slug}`}>
                        <Card className="h-full hover:shadow-xl transition-all hover:border-accent/30 group overflow-hidden">
                          <div className="h-48 bg-gradient-to-br from-accent/20 to-primary/20 relative">
                            {event.cover_image && (
                              <Image
                                src={event.cover_image || "/placeholder.svg"}
                                alt={event.title}
                                fill
                                className="object-cover"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                            <Badge
                              className="absolute top-3 right-3"
                              variant={event.is_virtual ? "default" : "secondary"}
                            >
                              {event.is_virtual ? (
                                <><Video className="h-3 w-3 mr-1" /> Virtual</>
                              ) : (
                                <><Building2 className="h-3 w-3 mr-1" /> In-Person</>
                              )}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="absolute top-3 left-3 h-8 w-8 bg-background/50 hover:bg-background/80"
                            >
                              <Bookmark className="h-4 w-4" />
                            </Button>
                            <div className="absolute bottom-4 left-4 right-4">
                              <div className="flex items-center gap-2 text-sm text-foreground/90 mb-2">
                                <Calendar className="h-4 w-4" />
                                <span>{formatDate(event.start_date)}</span>
                                <span>·</span>
                                <Clock className="h-4 w-4" />
                                <span>{formatTime(event.start_date)}</span>
                              </div>
                            </div>
                          </div>
                          <CardHeader className="pb-2">
                            <h3 className="font-semibold text-lg text-foreground group-hover:text-accent transition-colors line-clamp-2">
                              {event.title}
                            </h3>
                          </CardHeader>
                          <CardContent className="pb-2">
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {event.description}
                            </p>
                          </CardContent>
                          <CardFooter className="pt-2 flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              {event.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-4 w-4" />
                                  {event.location}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {event.max_attendees
                                  ? `${Math.floor(event.max_attendees * 0.7)}/${event.max_attendees}`
                                  : "Unlimited"}
                              </span>
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
                          </CardFooter>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* All Events */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    {searchQuery ? "Search Results" : "All Events"}
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    {filteredEvents.length} events found
                  </span>
                </div>

                {loading ? (
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                      <Card key={i} className="animate-pulse">
                        <CardContent className="pt-6">
                          <div className="flex gap-4">
                            <div className="h-24 w-32 bg-muted rounded" />
                            <div className="flex-1 space-y-2">
                              <div className="h-5 bg-muted rounded w-3/4" />
                              <div className="h-4 bg-muted rounded w-1/2" />
                              <div className="h-4 bg-muted rounded w-1/4" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : filteredEvents.length === 0 ? (
                  <Card className="p-12 text-center">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No events found</h3>
                    <p className="text-muted-foreground mb-4">
                      {searchQuery
                        ? "Try adjusting your search terms"
                        : "Check back later for upcoming events"}
                    </p>
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      Submit an Event
                    </Button>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {(searchQuery ? filteredEvents : upcomingEvents).map((event) => (
                      <Link key={event.id} href={`/events/${event.slug}`}>
                        <Card className="hover:shadow-lg transition-all hover:border-primary/30 group">
                          <CardContent className="pt-6">
                            <div className="flex gap-4">
                              {/* Date Box */}
                              <div className="hidden sm:flex flex-col items-center justify-center h-20 w-20 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
                                <span className="text-2xl font-bold text-primary">
                                  {new Date(event.start_date).getDate()}
                                </span>
                                <span className="text-xs text-muted-foreground uppercase">
                                  {new Date(event.start_date).toLocaleDateString("en-US", {
                                    month: "short",
                                  })}
                                </span>
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                  <Badge
                                    variant={event.is_virtual ? "default" : "secondary"}
                                    className="text-xs"
                                  >
                                    {event.is_virtual ? "Virtual" : "In-Person"}
                                  </Badge>
                                  <span className="text-sm text-muted-foreground">
                                    {formatTime(event.start_date)}
                                  </span>
                                </div>
                                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-1">
                                  {event.title}
                                </h3>
                                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                                  {event.description}
                                </p>
                                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                  {event.location && (
                                    <span className="flex items-center gap-1">
                                      <MapPin className="h-4 w-4" />
                                      {event.location}
                                    </span>
                                  )}
                                  <span className="flex items-center gap-1">
                                    <Users className="h-4 w-4" />
                                    {event.max_attendees
                                      ? `${Math.floor(event.max_attendees * 0.6)} registered`
                                      : "Open registration"}
                                  </span>
                                </div>
                              </div>

                              {/* Action */}
                              <div className="hidden md:flex flex-col items-end justify-between">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                >
                                  <Bookmark className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  className="bg-primary hover:bg-primary/90 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  Register
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Calendar Widget */}
              <Card className="overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Event Calendar
                  </h3>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    Subscribe to our calendar to never miss an event.
                  </p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Add to Calendar
                  </Button>
                </CardContent>
              </Card>

              {/* Categories */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-foreground">Categories</h3>
                </CardHeader>
                <CardContent className="space-y-2">
                  {eventCategories.map((category) => (
                    <Link
                      key={category.name}
                      href={`/events?category=${category.name.toLowerCase()}`}
                      className="flex items-center justify-between py-2 hover:text-primary transition-colors"
                    >
                      <span className="text-foreground">{category.name}</span>
                      <Badge variant="secondary">{category.count}</Badge>
                    </Link>
                  ))}
                </CardContent>
              </Card>

              {/* Newsletter */}
              <Card className="bg-gradient-to-br from-accent/10 to-primary/10">
                <CardHeader>
                  <h3 className="font-semibold text-foreground">Weekly Event Digest</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get curated events delivered to your inbox every Monday.
                  </p>
                  <div className="space-y-2">
                    <Input placeholder="Enter your email" />
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      Subscribe
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Host CTA */}
              <Card className="bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">Host Your Own Event</h3>
                  <p className="text-sm opacity-90 mb-4">
                    Share your expertise with the healthcare innovation community.
                  </p>
                  <Button variant="secondary" className="w-full bg-background text-foreground hover:bg-background/90">
                    Learn More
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
