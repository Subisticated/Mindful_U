"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Calendar, Clock, User, MessageSquare, Mail, Phone } from "lucide-react"
import type { Counselor } from "./counselor-card"
import type { AppointmentDetails } from "./appointment-scheduler"

interface AppointmentConfirmationProps {
  counselor: Counselor
  appointment: AppointmentDetails
  onClose: () => void
}

export function AppointmentConfirmation({ counselor, appointment, onClose }: AppointmentConfirmationProps) {
  const selectedDateObj = new Date(appointment.date)
  const formattedDate = selectedDateObj.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const appointmentId = `APT-${Date.now().toString().slice(-6)}`

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-chart-4/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-chart-4" />
        </div>
        <CardTitle className="text-xl">Appointment Confirmed!</CardTitle>
        <CardDescription>Your appointment has been successfully scheduled</CardDescription>
        <Badge variant="secondary" className="mx-auto w-fit">
          Confirmation ID: {appointmentId}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Appointment Details */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-lg border border-primary/20">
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
                <p className="text-sm text-muted-foreground">{appointment.time}</p>
              </div>
            </div>
          </div>

          <div className="p-3 border border-border rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="w-4 h-4 text-primary" />
              <p className="text-sm font-medium">Session Type</p>
            </div>
            <Badge variant="secondary" className="capitalize">
              {appointment.type.replace("-", " ")} Session
            </Badge>
          </div>
        </div>

        {/* Next Steps */}
        <div className="space-y-3">
          <h3 className="font-medium">What happens next?</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-0.5 text-primary" />
              <p>You'll receive a confirmation email with appointment details and preparation tips.</p>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 mt-0.5 text-primary" />
              <p>
                {appointment.type === "video"
                  ? "A video call link will be sent 30 minutes before your appointment."
                  : appointment.type === "phone"
                    ? "You'll receive a call at your registered phone number."
                    : "Location details will be provided in your confirmation email."}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 mt-0.5 text-primary" />
              <p>You can reschedule or cancel up to 24 hours before your appointment.</p>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium text-sm mb-2">Important Notes:</h4>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Please arrive 5 minutes early for your appointment</li>
            <li>• Bring any relevant documents or notes you'd like to discuss</li>
            <li>• If this is your first session, you'll complete a brief intake form</li>
            <li>• All sessions are confidential and follow professional guidelines</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="outline" className="flex-1 bg-transparent">
            Add to Calendar
          </Button>
          <Button variant="outline" className="flex-1 bg-transparent">
            View My Appointments
          </Button>
          <Button onClick={onClose} className="flex-1">
            Done
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
