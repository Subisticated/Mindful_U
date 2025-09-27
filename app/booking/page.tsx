"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { CounselorCard, type Counselor } from "@/components/booking/counselor-card"
import { AppointmentScheduler, type AppointmentDetails } from "@/components/booking/appointment-scheduler"
import { AppointmentConfirmation } from "@/components/booking/appointment-confirmation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Search, Filter, Clock, MapPin, Star } from "lucide-react"

// Mock counselor data
const mockCounselors: Counselor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    title: "Licensed Clinical Psychologist",
    specializations: ["Anxiety", "Depression", "Academic Stress", "CBT"],
    rating: 4.9,
    reviewCount: 127,
    experience: "8 years",
    location: "Campus Health Center",
    availability: "high",
    languages: ["English", "Spanish"],
    bio: "Dr. Johnson specializes in helping college students navigate anxiety, depression, and academic stress. She uses evidence-based approaches including CBT and mindfulness techniques.",
    nextAvailable: "Tomorrow at 2:00 PM",
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    title: "Licensed Professional Counselor",
    specializations: ["Stress Management", "Relationships", "Sleep Issues"],
    rating: 4.8,
    reviewCount: 89,
    experience: "6 years",
    location: "Student Wellness Center",
    availability: "medium",
    languages: ["English", "Mandarin"],
    bio: "Dr. Chen focuses on stress management and relationship counseling for students. He integrates mindfulness and solution-focused therapy approaches.",
    nextAvailable: "Friday at 10:00 AM",
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    title: "Clinical Social Worker",
    specializations: ["Trauma", "PTSD", "Crisis Intervention", "Group Therapy"],
    rating: 4.9,
    reviewCount: 156,
    experience: "10 years",
    location: "Mental Health Services",
    availability: "low",
    languages: ["English", "Spanish", "Portuguese"],
    bio: "Dr. Rodriguez is experienced in trauma-informed care and crisis intervention. She provides both individual and group therapy sessions.",
    nextAvailable: "Next Tuesday at 3:00 PM",
  },
  {
    id: "4",
    name: "Dr. James Wilson",
    title: "Psychiatrist",
    specializations: ["Medication Management", "Bipolar", "ADHD", "Depression"],
    rating: 4.7,
    reviewCount: 203,
    experience: "12 years",
    location: "Campus Medical Center",
    availability: "medium",
    languages: ["English"],
    bio: "Dr. Wilson specializes in psychiatric medication management and treatment of mood disorders. He works closely with therapy providers for comprehensive care.",
    nextAvailable: "Monday at 11:00 AM",
  },
]

type BookingStep = "browse" | "schedule" | "confirmed"

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState<BookingStep>("browse")
  const [selectedCounselor, setSelectedCounselor] = useState<Counselor | null>(null)
  const [confirmedAppointment, setConfirmedAppointment] = useState<AppointmentDetails | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [specializationFilter, setSpecializationFilter] = useState("all")
  const [availabilityFilter, setAvailabilityFilter] = useState("all")

  const filteredCounselors = mockCounselors.filter((counselor) => {
    const matchesSearch =
      searchTerm === "" ||
      counselor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      counselor.specializations.some((spec) => spec.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesSpecialization =
      specializationFilter === "all" ||
      counselor.specializations.some((spec) => spec.toLowerCase().includes(specializationFilter.toLowerCase()))

    const matchesAvailability = availabilityFilter === "all" || counselor.availability === availabilityFilter

    return matchesSearch && matchesSpecialization && matchesAvailability
  })

  const handleBookAppointment = (counselor: Counselor) => {
    setSelectedCounselor(counselor)
    setCurrentStep("schedule")
  }

  const handleViewProfile = (counselor: Counselor) => {
    // In a real app, this would open a detailed profile modal or page
    console.log("Viewing profile for:", counselor.name)
  }

  const handleConfirmAppointment = (appointment: AppointmentDetails) => {
    setConfirmedAppointment(appointment)
    setCurrentStep("confirmed")
  }

  const handleCancelScheduling = () => {
    setSelectedCounselor(null)
    setCurrentStep("browse")
  }

  const handleCloseConfirmation = () => {
    setCurrentStep("browse")
    setSelectedCounselor(null)
    setConfirmedAppointment(null)
  }

  if (currentStep === "confirmed" && selectedCounselor && confirmedAppointment) {
    return (
      <div className="space-y-8">
        <PageHeader
          title="Appointment Confirmed"
          description="Your counseling session has been successfully scheduled."
        />
        <AppointmentConfirmation
          counselor={selectedCounselor}
          appointment={confirmedAppointment}
          onClose={handleCloseConfirmation}
        />
      </div>
    )
  }

  if (currentStep === "schedule" && selectedCounselor) {
    return (
      <div className="space-y-8">
        <PageHeader title="Schedule Appointment" description={`Book your session with ${selectedCounselor.name}`} />
        <AppointmentScheduler
          counselor={selectedCounselor}
          onConfirm={handleConfirmAppointment}
          onCancel={handleCancelScheduling}
        />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Book Counselor"
        description="Connect with licensed mental health professionals who understand the unique challenges of college life."
      >
        <Badge variant="secondary" className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {mockCounselors.length} counselors available
        </Badge>
      </PageHeader>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Available Today</p>
                <p className="text-xl font-bold text-primary">
                  {mockCounselors.filter((c) => c.availability === "high").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-chart-4/10 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-chart-4" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-xl font-bold text-chart-4">4.8</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Experience</p>
                <p className="text-xl font-bold text-accent">9 yrs</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-chart-3" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Locations</p>
                <p className="text-xl font-bold text-chart-3">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            Find Your Counselor
          </CardTitle>
          <CardDescription>Filter by specialization, availability, or search by name</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Specialization</label>
              <Select value={specializationFilter} onValueChange={setSpecializationFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specializations</SelectItem>
                  <SelectItem value="anxiety">Anxiety</SelectItem>
                  <SelectItem value="depression">Depression</SelectItem>
                  <SelectItem value="stress">Stress Management</SelectItem>
                  <SelectItem value="relationships">Relationships</SelectItem>
                  <SelectItem value="academic">Academic Issues</SelectItem>
                  <SelectItem value="trauma">Trauma & PTSD</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Availability</label>
              <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Availability</SelectItem>
                  <SelectItem value="high">High Availability</SelectItem>
                  <SelectItem value="medium">Limited Availability</SelectItem>
                  <SelectItem value="low">Low Availability</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Counselors Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">
          {filteredCounselors.length} Counselor{filteredCounselors.length !== 1 ? "s" : ""} Available
        </h3>

        {filteredCounselors.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCounselors.map((counselor) => (
              <CounselorCard
                key={counselor.id}
                counselor={counselor}
                onBookAppointment={handleBookAppointment}
                onViewProfile={handleViewProfile}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No counselors found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filter criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSpecializationFilter("all")
                setAvailabilityFilter("all")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
