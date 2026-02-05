"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Video,
  Building2,
  Share2,
  Bookmark,
  ExternalLink,
  ArrowLeft,
  CheckCircle,
  Globe,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Event } from "@/lib/types/database"

export default function EventDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [registered, setRegistered] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    async function fetchEvent() {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("slug", slug)
        .single()

      if (!error && data) {
        setEvent(data)
      }
      setLoading(false)
    }
    fetchEvent()
  }, [slug])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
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
      timeZoneName: "short",
    })
  }

  const speakers = [
    {
      name: "Dr. Sarah Chen",
      title: "Chief Medical Officer",
      company: "HealthTech Innovations",
      avatar: "/avatars/sarah.jpg",
      topic: "AI in Clinical Decision Making",
    },
    {
      name: "Michael Torres",
      title: "CEO & Founder",
      company: "MedConnect",
      avatar: "/avatars/michael.jpg",
      topic: "The Future of Telemedicine",
    },
    {
      name: "Dr. Emily Watson",
      title: "Director of Digital Health",
      company: "Regional Health System",
      avatar: "/avatars/emily.jpg",
      topic: "Implementing Digital Therapeutics",
    },
  ]

  const agenda = [
    { time: "9:00 AM", title: "Registration & Networking", duration: "30 min" },
    { time: "9:30 AM", title: "Opening Keynote", duration: "45 min", speaker: "Dr. Sarah Chen" },
    { time: "10:15 AM", title: "Coffee Break", duration: "15 min" },
    { time: "10:30 AM", title: "Panel: Future of Healthcare", duration: "60 min" },
    { time: "11:30 AM", title: "Breakout Sessions", duration: "60 min" },
    { time: "12:30 PM", title: "Lunch & Networking", duration: "60 min" },
    { time: "1:30 PM", title: "Workshop Sessions", duration: "90 min" },
    { time: "3:00 PM", title: "Closing Remarks", duration: "30 min" },
  ]

  const relatedEvents = [
    {
      title: "Digital Health Summit 2026",
      date: "March 15, 2026",
      location: "San Francisco, CA",
    },
    {
      title: "AI in Healthcare Webinar",
      date: "February 20, 2026",
      location: "Virtual",
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="animate-pulse space-y-6">
            <div className="h-64 bg-muted rounded-xl" />
            <div className="h-8 bg-muted rounded w-1/2" />
            <div className="h-4 bg-muted rounded w-3/4" />
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12 text-center">
          <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-4">Event not found</h1>
          <p className="text-muted-foreground mb-6">
            The event you are looking for does not exist or has been removed.
          </p>
          <Button asChild>
            <Link href="/events">Browse Events</Link>
          </Button>
        </main>
        <Footer />
      </div>
    )
  }

  const registrationPercentage = event.max_attendees
    ? Math.floor((event.max_attendees * 0.72) / event.max_attendees * 100)
    : 0

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <div className="relative">
          <div className="h-64 md:h-80 bg-gradient-to-br from-accent/30 via-primary/20 to-secondary/10 relative">
            {event.cover_image && (
              <Image
                src={event.cover_image || "/placeholder.svg"}
                alt={event.title}
                fill
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          </div>
          <div className="container mx-auto px-4">
            <div className="relative -mt-20 pb-6">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Events
              </Link>
              <div className="flex flex-wrap items-start gap-3 mb-4">
                <Badge
                  variant={event.is_virtual ? "default" : "secondary"}
                  className="text-sm"
                >
                  {event.is_virtual ? (
                    <><Video className="h-3 w-3 mr-1" /> Virtual Event</>
                  ) : (
                    <><Building2 className="h-3 w-3 mr-1" /> In-Person Event</>
                  )}
                </Badge>
                <Badge variant="outline" className="text-sm">
                  Conference
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                {event.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  {formatDate(event.start_date)}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  {formatTime(event.start_date)}
                </span>
                {event.location && (
                  <span className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {event.location}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="about" className="space-y-6">
                <TabsList>
                  <TabsTrigger value="about">About</TabsTrigger>
                  <TabsTrigger value="agenda">Agenda</TabsTrigger>
                  <TabsTrigger value="speakers">Speakers</TabsTrigger>
                </TabsList>

                <TabsContent value="about" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <h2 className="text-xl font-semibold text-foreground">Event Overview</h2>
                    </CardHeader>
                    <CardContent className="prose prose-muted max-w-none">
                      <p className="text-muted-foreground leading-relaxed">
                        {event.description}
                      </p>
                      <p className="text-muted-foreground leading-relaxed mt-4">
                        Join us for an immersive experience that brings together healthcare
                        innovators, technology leaders, and industry experts. This event
                        features keynote presentations, panel discussions, hands-on workshops,
                        and networking opportunities.
                      </p>
                      <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">
                        What You Will Learn
                      </h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          Latest trends in healthcare technology and digital transformation
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          Best practices for implementing AI in clinical settings
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          Regulatory considerations for digital health products
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          Strategies for scaling healthcare innovation
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Location */}
                  {!event.is_virtual && event.location && (
                    <Card>
                      <CardHeader>
                        <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-primary" />
                          Venue
                        </h2>
                      </CardHeader>
                      <CardContent>
                        <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                          <Globe className="h-12 w-12 text-muted-foreground" />
                        </div>
                        <h3 className="font-semibold text-foreground">{event.location}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          123 Innovation Drive, San Francisco, CA 94102
                        </p>
                        <Button variant="outline" className="mt-4 bg-transparent" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Get Directions
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="agenda" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <h2 className="text-xl font-semibold text-foreground">Event Schedule</h2>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {agenda.map((item, index) => (
                        <div
                          key={index}
                          className="flex gap-4 pb-4 border-b last:border-0 last:pb-0"
                        >
                          <div className="w-24 flex-shrink-0">
                            <span className="text-sm font-medium text-primary">{item.time}</span>
                            <div className="text-xs text-muted-foreground">{item.duration}</div>
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{item.title}</h3>
                            {item.speaker && (
                              <p className="text-sm text-muted-foreground">{item.speaker}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="speakers" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {speakers.map((speaker) => (
                      <Card key={speaker.name} className="hover:shadow-md transition-shadow">
                        <CardContent className="pt-6">
                          <div className="flex gap-4">
                            <Avatar className="h-16 w-16">
                              <AvatarImage src={speaker.avatar || "/placeholder.svg"} />
                              <AvatarFallback className="text-lg">
                                {speaker.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-semibold text-foreground">{speaker.name}</h3>
                              <p className="text-sm text-muted-foreground">{speaker.title}</p>
                              <p className="text-sm text-primary">{speaker.company}</p>
                              <Badge variant="outline" className="mt-2 text-xs">
                                {speaker.topic}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Registration Card */}
              <Card className="sticky top-4">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-foreground mb-1">
                      {event.max_attendees ? "Free" : "Free"}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {event.max_attendees
                        ? `${Math.floor(event.max_attendees * 0.72)} of ${event.max_attendees} spots filled`
                        : "Unlimited spots available"}
                    </p>
                    {event.max_attendees && (
                      <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${registrationPercentage}%` }}
                        />
                      </div>
                    )}
                  </div>

                  <Button
                    className={`w-full mb-3 ${
                      registered
                        ? "bg-muted text-foreground hover:bg-muted/80"
                        : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    }`}
                    size="lg"
                    onClick={() => setRegistered(!registered)}
                  >
                    {registered ? (
                      <>
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Registered
                      </>
                    ) : (
                      "Register Now"
                    )}
                  </Button>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => setSaved(!saved)}
                    >
                      <Bookmark
                        className={`h-4 w-4 mr-2 ${saved ? "fill-current" : ""}`}
                      />
                      {saved ? "Saved" : "Save"}
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Event Details */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-foreground">Event Details</h3>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
                    <div>
                      <div className="font-medium text-foreground">Date</div>
                      <div className="text-muted-foreground">{formatDate(event.start_date)}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                    <div>
                      <div className="font-medium text-foreground">Time</div>
                      <div className="text-muted-foreground">
                        {formatTime(event.start_date)}
                        {event.end_date && ` - ${formatTime(event.end_date)}`}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    {event.is_virtual ? (
                      <Video className="h-5 w-5 text-primary flex-shrink-0" />
                    ) : (
                      <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                    )}
                    <div>
                      <div className="font-medium text-foreground">Location</div>
                      <div className="text-muted-foreground">
                        {event.is_virtual ? "Virtual Event" : event.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-primary flex-shrink-0" />
                    <div>
                      <div className="font-medium text-foreground">Attendees</div>
                      <div className="text-muted-foreground">
                        {event.max_attendees
                          ? `${Math.floor(event.max_attendees * 0.72)} registered`
                          : "Open registration"}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Related Events */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-foreground">Related Events</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedEvents.map((relatedEvent) => (
                    <Link
                      key={relatedEvent.title}
                      href="#"
                      className="block hover:text-primary transition-colors"
                    >
                      <div className="text-sm font-medium text-foreground hover:text-primary">
                        {relatedEvent.title}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {relatedEvent.date} · {relatedEvent.location}
                      </div>
                    </Link>
                  ))}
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
