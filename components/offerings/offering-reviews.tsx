"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { Review } from "@/lib/types/database"
import { Star, ThumbsUp } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface OfferingReviewsProps {
  reviews: Review[]
  offeringId: string
}

export function OfferingReviews({ reviews, offeringId }: OfferingReviewsProps) {
  const [showForm, setShowForm] = useState(false)
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)

  return (
    <div className="space-y-6">
      {/* Write Review Button */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          Customer Reviews ({reviews.length})
        </h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          Write a Review
        </Button>
      </div>

      {/* Review Form */}
      {showForm && (
        <Card className="border-border">
          <CardContent className="p-6 space-y-4">
            <div>
              <Label className="text-sm font-medium">Your Rating</Label>
              <div className="flex items-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className="p-1 hover:scale-110 transition-transform"
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => setRating(star)}
                  >
                    <Star
                      className={`h-6 w-6 ${
                        star <= (hoveredRating || rating)
                          ? "fill-accent text-accent"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm text-muted-foreground">
                  {rating > 0 ? `${rating} star${rating > 1 ? "s" : ""}` : "Select rating"}
                </span>
              </div>
            </div>

            <div>
              <Label htmlFor="review">Your Review</Label>
              <Textarea
                id="review"
                placeholder="Share your experience with this offering..."
                className="mt-2 min-h-32"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Submit Review
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id} className="border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={review.user?.avatar_url || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {review.user?.full_name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-medium text-foreground">
                          {review.user?.full_name || "Anonymous"}
                        </span>
                        <span className="text-sm text-muted-foreground ml-2">
                          {formatDistanceToNow(new Date(review.created_at), { addSuffix: true })}
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= review.rating
                                ? "fill-accent text-accent"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {review.title && (
                      <h4 className="font-medium text-foreground mt-2">{review.title}</h4>
                    )}

                    {review.content && (
                      <p className="text-muted-foreground mt-2 leading-relaxed">
                        {review.content}
                      </p>
                    )}

                    <div className="mt-4 flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <ThumbsUp className="h-4 w-4 mr-1.5" />
                        Helpful ({review.helpful_count || 0})
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/30 rounded-xl">
          <Star className="h-12 w-12 mx-auto text-muted-foreground/30" />
          <h4 className="mt-4 text-lg font-medium text-foreground">No reviews yet</h4>
          <p className="mt-2 text-muted-foreground">
            Be the first to share your experience with this offering.
          </p>
        </div>
      )}
    </div>
  )
}
