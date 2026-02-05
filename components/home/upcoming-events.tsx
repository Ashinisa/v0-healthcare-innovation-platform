"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"
import type { Event } from "@/lib/types/database"
import { ArrowRight, Calendar, MapPin, Video, Clock, Users } from "lucide-react"
import { format, isSameDay } from "date-fns"

const eventTypeIcons: Record<string, typeof Video> = {
  webinar: Video,
  conference: Users,
  workshop: Users,
  meetup: Users,
  virtual: Video,
}

const eventTypeLabels: Record<string, string> = {
  webinar: "Webinar",
  conference: "Conference",
  workshop: "Workshop",
  meetup: "Meetup",
  virtual: "Virtual Event",
}

export function UpcomingEvents() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchEvents = async () => {
      const { data } = await supabase
        .from("events")
        .select(`
          *,
          organizer:profiles(*),
          category:categories(*)
        `)
        .eq("status", "published")
        .gte("start_date", new Date().toISOString())
        .order("start_date", { ascending: true })
        .limit(3)
      
      if (data) setEvents(data)
      setLoading(false)
    }
    fetchEvents()
  }, [supabase])

  if (loading) {
    return (
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-48 mb-4" />
            <div className="h-4 bg-muted rounded w-72 mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-72 bg-muted rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Placeholder events if none exist
  const displayEvents = events.length > 0 ? events : [
    {
      id: "1",
      title: "Healthcare AI Summit 2026",
      slug: "healthcare-ai-summit-2026",
      description: "Join industry leaders discussing the future of artificial intelligence in healthcare.",
      event_type: "conference" as const,
      start_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      end_date: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(),
      location: "San Francisco, CA",
      is_free: false,
      price: 299,
      featured: true,
      category: { name: "Health IT", slug: "health-it" },
    },
    {
      id: "2",
      title: "Digital Health Webinar Series",
      slug: "digital-health-webinar-series",
      description: "Weekly insights on digital health transformation from industry experts.",
      event_type: "webinar" as const,
      start_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      virtual_link: "https://zoom.us",
      is_free: true,
      featured: false,
      category: { name: "Digital Health", slug: "digital-health" },
    },
    {
      id: "3",
      title: "Telemedicine Implementation Workshop",
      slug: "telemedicine-workshop",
      description: "Hands-on workshop for healthcare organizations implementing telehealth solutions.",
      event_type: "workshop" as const,
      start_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      location: "Boston, MA",
      is_free: false,
      price: 149,
      featured: false,
      category: { name: "Telemedicine", slug: "telemedicine" },
    },
  ] as Event[]

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Upcoming Events</h2>
            <p className="mt-2 text-muted-foreground">
              Conferences, webinars, and workshops for healthcare innovators
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/events">
              View All Events
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayEvents.map((event) => {
            const EventIcon = eventTypeIcons[event.event_type] || Calendar
            const isVirtual = event.event_type === "webinar" || event.event_type === "virtual"
            
            return (
              <Card key={event.id} className="group overflow-hidden bg-card hover:shadow-lg transition-all duration-300 border-border hover:border-primary/30">
                <Link href={`/events/${event.slug}`}>
                  <CardContent className="p-6">
                    {/* Date Badge */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-14 w-14 rounded-xl bg-primary/10 flex flex-col items-center justify-center">
                          <span className="text-xs font-medium text-primary uppercase">
                            {format(new Date(event.start_date), "MMM")}
                          </span>
                          <span className="text-xl font-bold text-primary leading-none">
                            {format(new Date(event.start_date), "d")}
                          </span>
                        </div>
                        <div>
                          <Badge variant="secondary" className="text-xs bg-secondary/10 text-secondary">
                            {eventTypeLabels[event.event_type]}
                          </Badge>
                        </div>
                      </div>
                      {event.featured && (
                        <Badge className="bg-accent text-accent-foreground text-xs">Featured</Badge>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {event.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                      {event.description}
                    </p>

                    {/* Meta Info */}
                    <div className="mt-4 space-y-2">
                      {/* Time */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{format(new Date(event.start_date), "h:mm a")}</span>
                        {event.end_date && !isSameDay(new Date(event.start_date), new Date(event.end_date)) && (
                          <span>- {format(new Date(event.end_date), "MMM d")}</span>
                        )}
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {isVirtual ? (
                          <>
                            <Video className="h-4 w-4" />
                            <span>Virtual Event</span>
                          </>
                        ) : (
                          <>
                            <MapPin className="h-4 w-4" />
                            <span className="line-clamp-1">{event.location || "Location TBA"}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                      {event.category && (
                        <Badge variant="outline" className="text-xs">
                          {event.category.name}
                        </Badge>
                      )}
                      <span className={`text-sm font-medium ${event.is_free ? "text-green-600" : "text-foreground"}`}>
                        {event.is_free ? "Free" : event.price ? `$${event.price}` : "Paid"}
                      </span>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
