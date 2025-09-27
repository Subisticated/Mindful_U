"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, MapPin, Clock, Users, Calendar } from "lucide-react"

export interface Counselor {
  id: string
  name: string
  title: string
  specializations: string[]
  rating: number
  reviewCount: number
  experience: string
  location: string
  availability: "high" | "medium" | "low"
  languages: string[]
  bio: string
  image?: string
  nextAvailable: string
}

interface CounselorCardProps {
  counselor: Counselor
  onBookAppointment: (counselor: Counselor) => void
  onViewProfile: (counselor: Counselor) => void
}

export function CounselorCard({ counselor, onBookAppointment, onViewProfile }: CounselorCardProps) {
  const getAvailabilityColor = () => {
    switch (counselor.availability) {
      case "high":
        return "bg-chart-4/10 text-chart-4"
      case "medium":
        return "bg-primary/10 text-primary"
      case "low":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted/10 text-muted-foreground"
    }
  }

  const getAvailabilityText = () => {
    switch (counselor.availability) {
      case "high":
        return "High Availability"
      case "medium":
        return "Limited Availability"
      case "low":
        return "Low Availability"
      default:
        return "Unavailable"
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={counselor.image || "/placeholder.svg"} alt={counselor.name} />
            <AvatarFallback className="text-lg font-semibold">
              {counselor.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <div>
              <CardTitle className="text-lg">{counselor.name}</CardTitle>
              <CardDescription className="text-sm">{counselor.title}</CardDescription>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-medium">{counselor.rating}</span>
                <span>({counselor.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{counselor.experience}</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Specializations */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Specializations:</p>
          <div className="flex flex-wrap gap-1">
            {counselor.specializations.slice(0, 3).map((spec, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {spec}
              </Badge>
            ))}
            {counselor.specializations.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{counselor.specializations.length - 3}
              </Badge>
            )}
          </div>
        </div>

        {/* Location & Languages */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">{counselor.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">{counselor.languages.join(", ")}</span>
          </div>
        </div>

        {/* Availability */}
        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div className="space-y-1">
            <Badge variant="secondary" className={`${getAvailabilityColor()} text-xs`}>
              {getAvailabilityText()}
            </Badge>
            <p className="text-xs text-muted-foreground">Next available: {counselor.nextAvailable}</p>
          </div>
          <Calendar className="w-5 h-5 text-muted-foreground" />
        </div>

        {/* Bio Preview */}
        <p className="text-sm text-muted-foreground text-pretty line-clamp-2">{counselor.bio}</p>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button onClick={() => onViewProfile(counselor)} variant="outline" className="flex-1 bg-transparent">
            View Profile
          </Button>
          <Button
            onClick={() => onBookAppointment(counselor)}
            className="flex-1"
            disabled={counselor.availability === "low"}
          >
            Book Appointment
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
