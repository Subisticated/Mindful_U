"use client"

import { Phone, MessageCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const emergencyContacts = [
  {
    name: "National Suicide Prevention Lifeline",
    number: "988",
    description: "24/7 crisis support",
    type: "call",
    available: "24/7",
  },
  {
    name: "Crisis Text Line",
    number: "741741",
    description: "Text HOME to 741741",
    type: "text",
    available: "24/7",
  },
  {
    name: "Campus Counseling Center",
    number: "(555) 123-4567",
    description: "On-campus mental health services",
    type: "call",
    available: "Mon-Fri 8AM-5PM",
  },
  {
    name: "Emergency Services",
    number: "911",
    description: "For immediate medical emergencies",
    type: "emergency",
    available: "24/7",
  },
]

export function EmergencyContacts() {
  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`
  }

  const handleText = (number: string) => {
    window.location.href = `sms:${number}`
  }

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Emergency Contacts</h2>
        <p className="text-muted-foreground">Immediate help is available 24/7</p>
      </div>

      <div className="grid gap-4">
        {emergencyContacts.map((contact, index) => (
          <Card key={index} className="border-l-4 border-l-red-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{contact.name}</CardTitle>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 mr-1" />
                  {contact.available}
                </div>
              </div>
              <CardDescription>{contact.description}</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex gap-2">
                {contact.type === "call" || contact.type === "emergency" ? (
                  <Button onClick={() => handleCall(contact.number)} className="flex-1 bg-red-600 hover:bg-red-700">
                    <Phone className="w-4 h-4 mr-2" />
                    Call {contact.number}
                  </Button>
                ) : (
                  <Button onClick={() => handleText(contact.number)} className="flex-1 bg-blue-600 hover:bg-blue-700">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Text {contact.number}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
