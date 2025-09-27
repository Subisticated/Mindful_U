"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, X } from "lucide-react"

export interface FilterState {
  search: string
  category: string
  type: string
  difficulty: string
  bookmarkedOnly: boolean
}

interface ResourceFiltersProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  resultCount: number
}

const categories = [
  { value: "all", label: "All Categories" },
  { value: "anxiety", label: "Anxiety" },
  { value: "depression", label: "Depression" },
  { value: "stress", label: "Stress Management" },
  { value: "sleep", label: "Sleep" },
  { value: "relationships", label: "Relationships" },
  { value: "academic", label: "Academic Pressure" },
  { value: "general", label: "General Wellbeing" },
]

const types = [
  { value: "all", label: "All Types" },
  { value: "article", label: "Articles" },
  { value: "video", label: "Videos" },
  { value: "podcast", label: "Podcasts" },
  { value: "guide", label: "Guides" },
]

const difficulties = [
  { value: "all", label: "All Levels" },
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
]

export function ResourceFilters({ filters, onFiltersChange, resultCount }: ResourceFiltersProps) {
  const updateFilter = (key: keyof FilterState, value: string | boolean) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    onFiltersChange({
      search: "",
      category: "all",
      type: "all",
      difficulty: "all",
      bookmarkedOnly: false,
    })
  }

  const hasActiveFilters =
    filters.search ||
    filters.category !== "all" ||
    filters.type !== "all" ||
    filters.difficulty !== "all" ||
    filters.bookmarkedOnly

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Filter className="w-5 h-5 text-primary" />
            Filters
          </CardTitle>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
              <X className="w-4 h-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search" className="text-sm font-medium">
            Search Resources
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Search by title, author, or keywords..."
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Category</Label>
          <Select value={filters.category} onValueChange={(value) => updateFilter("category", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Type Filter */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Content Type</Label>
          <Select value={filters.type} onValueChange={(value) => updateFilter("type", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {types.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Difficulty Filter */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Difficulty Level</Label>
          <Select value={filters.difficulty} onValueChange={(value) => updateFilter("difficulty", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {difficulties.map((difficulty) => (
                <SelectItem key={difficulty.value} value={difficulty.value}>
                  {difficulty.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Bookmarked Only */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="bookmarked"
            checked={filters.bookmarkedOnly}
            onChange={(e) => updateFilter("bookmarkedOnly", e.target.checked)}
            className="rounded border-border"
          />
          <Label htmlFor="bookmarked" className="text-sm font-medium cursor-pointer">
            Show bookmarked only
          </Label>
        </div>

        {/* Results Count */}
        <div className="pt-2 border-t border-border">
          <Badge variant="secondary" className="text-xs">
            {resultCount} resources found
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
