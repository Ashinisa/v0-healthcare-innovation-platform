"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import type { Category } from "@/lib/types/database"
import { SlidersHorizontal, X } from "lucide-react"

interface OfferingsFiltersProps {
  categories: Category[]
  selectedCategory?: string
  selectedPricing?: string
  selectedSort?: string
}

const pricingOptions = [
  { value: "", label: "All Pricing" },
  { value: "free", label: "Free" },
  { value: "freemium", label: "Freemium" },
  { value: "paid", label: "Paid" },
  { value: "subscription", label: "Subscription" },
  { value: "contact", label: "Contact for Pricing" },
]

const sortOptions = [
  { value: "", label: "Featured First" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "name", label: "Name (A-Z)" },
]

export function OfferingsFilters({
  categories,
  selectedCategory = "",
  selectedPricing = "",
  selectedSort = "",
}: OfferingsFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.delete("page")
    router.push(`/offerings?${params.toString()}`)
  }

  const clearFilters = () => {
    const params = new URLSearchParams()
    const q = searchParams.get("q")
    if (q) params.set("q", q)
    router.push(`/offerings?${params.toString()}`)
  }

  const hasFilters = selectedCategory || selectedPricing || selectedSort

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Clear Filters */}
      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="w-full justify-start text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4 mr-2" />
          Clear all filters
        </Button>
      )}

      {/* Categories */}
      <div>
        <Label className="text-sm font-semibold text-foreground">Category</Label>
        <RadioGroup
          value={selectedCategory}
          onValueChange={(value) => updateFilter("category", value)}
          className="mt-3 space-y-2"
        >
          <div className="flex items-center">
            <RadioGroupItem value="" id="cat-all" />
            <Label htmlFor="cat-all" className="ml-2 text-sm font-normal cursor-pointer">
              All Categories
            </Label>
          </div>
          {categories.map((category) => (
            <div key={category.id} className="flex items-center">
              <RadioGroupItem value={category.slug} id={`cat-${category.slug}`} />
              <Label htmlFor={`cat-${category.slug}`} className="ml-2 text-sm font-normal cursor-pointer">
                {category.name}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Separator />

      {/* Pricing */}
      <div>
        <Label className="text-sm font-semibold text-foreground">Pricing</Label>
        <RadioGroup
          value={selectedPricing}
          onValueChange={(value) => updateFilter("pricing", value)}
          className="mt-3 space-y-2"
        >
          {pricingOptions.map((option) => (
            <div key={option.value} className="flex items-center">
              <RadioGroupItem value={option.value} id={`pricing-${option.value || "all"}`} />
              <Label htmlFor={`pricing-${option.value || "all"}`} className="ml-2 text-sm font-normal cursor-pointer">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Separator />

      {/* Sort */}
      <div>
        <Label className="text-sm font-semibold text-foreground">Sort By</Label>
        <RadioGroup
          value={selectedSort}
          onValueChange={(value) => updateFilter("sort", value)}
          className="mt-3 space-y-2"
        >
          {sortOptions.map((option) => (
            <div key={option.value} className="flex items-center">
              <RadioGroupItem value={option.value} id={`sort-${option.value || "default"}`} />
              <Label htmlFor={`sort-${option.value || "default"}`} className="ml-2 text-sm font-normal cursor-pointer">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden lg:block sticky top-20">
        <h3 className="font-semibold text-foreground mb-4">Filters</h3>
        <FilterContent />
      </div>

      {/* Mobile Filters */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full bg-transparent">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
              {hasFilters && (
                <span className="ml-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {[selectedCategory, selectedPricing, selectedSort].filter(Boolean).length}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}
