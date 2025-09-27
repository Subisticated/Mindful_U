"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, User, MessageSquare, CheckCircle } from "lucide-react"
import type { Counselor } from "./counselor-card"

interface TimeSlot {
  time: string
  available: boolean
}

interface AppointmentSchedulerProps {
  counselor: Counselor
  onConfirm: (appointment: AppointmentDetails) => void
  onCancel: () => void
}

export interface AppointmentDetails {
  counselorId: string
  date: string
  time: string
  type: "in-person" | "video" | "phone"
  reason: string
  notes: string
}

export function AppointmentScheduler({ counselor, onConfirm, onCancel }: AppointmentSchedulerProps) {
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [appointmentType, setAppointmentType] = useState<"in-person" | "video" | "phone">("video")
  const [reason, setReason] = useState("")
  const [notes, setNotes] = useState("")
  const [step, setStep] = useState<"schedule" | "details" | "confirm">("schedule")

  // Mock available dates (next 14 days, excluding weekends)
  const getAvailableDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        // Exclude weekends
        dates.push({
          value: date.toISOString().split("T")[0],
          label: date.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
          }),
        })
      }
    }
    return dates
  }

  // Mock available time slots
  const getAvailableTimeSlots = (): TimeSlot[] => {
    const slots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"]
    return slots.map((time) => ({
      time,
      available: Math.random() > 0.3, // Mock availability
    }))
  }

  const availableDates = getAvailableDates()
  const timeSlots = getAvailableTimeSlots()

  const handleNext = () => {
    if (step === "schedule") {
      setStep("details")
    } else if (step === "details") {
      setStep("confirm")
    }
  }

  const handleConfirm = () => {
    const appointment: AppointmentDetails = {
      counselorId: counselor.id,
      date: selectedDate,
      time: selectedTime,
      type: appointmentType,
      reason,
      notes,
    }
    onConfirm(appointment)
  }

  const canProceedFromSchedule = selectedDate && selectedTime
  const canProceedFromDetails = reason.trim().length > 0

  if (step === "confirm") {
    const selectedDateObj = new Date(selectedDate)
    const formattedDate = selectedDateObj.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="w-12 h-12 bg-chart-4/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-6 h-6 text-chart-4" />
          </div>
          <CardTitle>Confirm Your Appointment</CardTitle>
          <CardDescription>Please review your appointment details before confirming</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Appointment Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
              <User className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">{counselor.name}</p>
                <p className="text-sm text-muted-foreground">{counselor.title}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 border border-border rounded-lg">
                <Calendar className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-sm font-medium">Date</p>
                  <p className="text-sm text-muted-foreground">{formattedDate}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 border border-border rounded-lg">
                <Clock className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-sm font-medium">Time</p>
                  <p className="text-sm text-muted-foreground">{selectedTime}</p>
                </div>
              </div>
            </div>

            <div className="p-3 border border-border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4 text-primary" />
                <p className="text-sm font-medium">Session Type</p>
              </div>
              <Badge variant="secondary" className="capitalize">
                {appointmentType.replace("-", " ")} Session
              </Badge>
            </div>

            <div className="p-3 border border-border rounded-lg">
              <p className="text-sm font-medium mb-2">Reason for Visit</p>
              <p className="text-sm text-muted-foreground">{reason}</p>
            </div>

            {notes && (
              <div className="p-3 border border-border rounded-lg">
                <p className="text-sm font-medium mb-2">Additional Notes</p>
                <p className="text-sm text-muted-foreground">{notes}</p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep("details")} className="flex-1 bg-transparent">
              Back
            </Button>
            <Button onClick={handleConfirm} className="flex-1">
              Confirm Appointment
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (step === "details") {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Appointment Details</CardTitle>
          <CardDescription>Tell us more about your appointment needs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Session Type */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Session Type</Label>
            <Select value={appointmentType} onValueChange={(value: any) => setAppointmentType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="video">Video Call</SelectItem>
                <SelectItem value="in-person">In-Person</SelectItem>
                <SelectItem value="phone">Phone Call</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reason */}
          <div className="space-y-2">
            <Label htmlFor="reason" className="text-sm font-medium">
              Reason for Visit *
            </Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="Select a reason" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="anxiety">Anxiety Support</SelectItem>
                <SelectItem value="depression">Depression Support</SelectItem>
                <SelectItem value="stress">Stress Management</SelectItem>
                <SelectItem value="academic">Academic Pressure</SelectItem>
                <SelectItem value="relationships">Relationship Issues</SelectItem>
                <SelectItem value="general">General Mental Health</SelectItem>
                <SelectItem value="crisis">Crisis Support</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-medium">
              Additional Notes (Optional)
            </Label>
            <Textarea
              id="notes"
              placeholder="Share any specific concerns or topics you'd like to discuss..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[100px] resize-none"
            />
            <p className="text-xs text-muted-foreground">
              This information helps your counselor prepare for your session.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep("schedule")} className="flex-1 bg-transparent">
              Back
            </Button>
            <Button onClick={handleNext} disabled={!canProceedFromDetails} className="flex-1">
              Review Appointment
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Schedule Appointment</CardTitle>
        <CardDescription>Choose your preferred date and time with {counselor.name}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Date Selection */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Select Date</Label>
          <Select value={selectedDate} onValueChange={setSelectedDate}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a date" />
            </SelectTrigger>
            <SelectContent>
              {availableDates.map((date) => (
                <SelectItem key={date.value} value={date.value}>
                  {date.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Time Selection */}
        {selectedDate && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Select Time</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {timeSlots.map((slot) => (
                <Button
                  key={slot.time}
                  variant={selectedTime === slot.time ? "default" : "outline"}
                  size="sm"
                  disabled={!slot.available}
                  onClick={() => setSelectedTime(slot.time)}
                  className="text-xs bg-transparent"
                >
                  {slot.time}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">All times are in your local timezone</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
            Cancel
          </Button>
          <Button onClick={handleNext} disabled={!canProceedFromSchedule} className="flex-1">
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
