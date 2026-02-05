export interface Institution {
  id: string
  name: string
  description: string | null
  logo_url: string | null
  website: string | null
  verified: boolean
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  avatar_url: string | null
  bio: string | null
  role: 'user' | 'provider' | 'admin'
  institution_id: string | null
  created_at: string
  updated_at: string
  institution?: Institution
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  parent_id: string | null
  created_at: string
}

export interface Offering {
  id: string
  title: string
  slug: string
  description: string | null
  long_description: string | null
  category_id: string | null
  institution_id: string | null
  provider_id: string | null
  pricing_model: 'free' | 'freemium' | 'paid' | 'subscription' | 'contact'
  price_range: string | null
  image_url: string | null
  website: string | null
  status: 'draft' | 'pending' | 'published' | 'archived'
  featured: boolean
  created_at: string
  updated_at: string
  category?: Category
  institution?: Institution
  provider?: Profile
  reviews?: Review[]
  avg_rating?: number
  review_count?: number
}

export interface NewsArticle {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  image_url: string | null
  author_id: string | null
  category_id: string | null
  status: 'draft' | 'published' | 'archived'
  featured: boolean
  published_at: string | null
  created_at: string
  updated_at: string
  author?: Profile
  category?: Category
}

export interface Community {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  category_id: string | null
  creator_id: string | null
  is_private: boolean
  member_count: number
  created_at: string
  updated_at: string
  category?: Category
  creator?: Profile
}

export interface CommunityMembership {
  id: string
  community_id: string
  user_id: string
  role: 'member' | 'moderator' | 'admin'
  joined_at: string
}

export interface Event {
  id: string
  title: string
  slug: string
  description: string | null
  long_description: string | null
  image_url: string | null
  event_type: 'webinar' | 'conference' | 'workshop' | 'meetup' | 'virtual'
  start_date: string
  end_date: string | null
  timezone: string
  location: string | null
  virtual_link: string | null
  organizer_id: string | null
  category_id: string | null
  max_attendees: number | null
  registration_deadline: string | null
  is_free: boolean
  price: number | null
  status: 'draft' | 'published' | 'cancelled' | 'completed'
  featured: boolean
  created_at: string
  updated_at: string
  organizer?: Profile
  category?: Category
  attendee_count?: number
}

export interface EventRegistration {
  id: string
  event_id: string
  user_id: string
  status: 'registered' | 'waitlisted' | 'cancelled' | 'attended'
  registered_at: string
}

export interface Review {
  id: string
  offering_id: string
  user_id: string
  rating: number
  title: string | null
  content: string | null
  helpful_count: number
  created_at: string
  updated_at: string
  user?: Profile
}

export interface SavedItem {
  id: string
  user_id: string
  item_type: 'offering' | 'article' | 'event' | 'community'
  item_id: string
  created_at: string
}
