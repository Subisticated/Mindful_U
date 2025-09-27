"use client"

import { useState } from "react"
import { Plus, Trash2, Save, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface SafetyPlanItem {
  id: string
  content: string
}

interface SafetyPlanData {
  warningSignals: SafetyPlanItem[]
  copingStrategies: SafetyPlanItem[]
  supportContacts: SafetyPlanItem[]
  professionalContacts: SafetyPlanItem[]
  environmentSafety: string
  reasonsToLive: SafetyPlanItem[]
}

export function SafetyPlan() {
  const [safetyPlan, setSafetyPlan] = useState<SafetyPlanData>({
    warningSignals: [],
    copingStrategies: [],
    supportContacts: [],
    professionalContacts: [],
    environmentSafety: "",
    reasonsToLive: [],
  })

  const addItem = (category: keyof Omit<SafetyPlanData, "environmentSafety">) => {
    const newItem: SafetyPlanItem = {
      id: Date.now().toString(),
      content: "",
    }
    setSafetyPlan((prev) => ({
      ...prev,
      [category]: [...prev[category], newItem],
    }))
  }

  const updateItem = (category: keyof Omit<SafetyPlanData, "environmentSafety">, id: string, content: string) => {
    setSafetyPlan((prev) => ({
      ...prev,
      [category]: prev[category].map((item) => (item.id === id ? { ...item, content } : item)),
    }))
  }

  const removeItem = (category: keyof Omit<SafetyPlanData, "environmentSafety">, id: string) => {
    setSafetyPlan((prev) => ({
      ...prev,
      [category]: prev[category].filter((item) => item.id !== id),
    }))
  }

  const savePlan = () => {
    localStorage.setItem("safetyPlan", JSON.stringify(safetyPlan))
    alert("Safety plan saved successfully!")
  }

  const renderSection = (
    title: string,
    description: string,
    category: keyof Omit<SafetyPlanData, "environmentSafety">,
    placeholder: string,
  ) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {safetyPlan[category].map((item, index) => (
          <div key={item.id} className="flex gap-2">
            <Input
              placeholder={`${placeholder} ${index + 1}`}
              value={item.content}
              onChange={(e) => updateItem(category, item.id, e.target.value)}
              className="flex-1"
            />
            <Button variant="outline" size="icon" onClick={() => removeItem(category, item.id)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
        <Button variant="outline" onClick={() => addItem(category)} className="w-full">
          <Plus className="w-4 h-4 mr-2" />
          Add {title.slice(0, -1)}
        </Button>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Personal Safety Plan</h2>
        <p className="text-muted-foreground">Create a personalized plan to help you stay safe during difficult times</p>
      </div>

      <div className="space-y-6">
        {renderSection(
          "Warning Signals",
          "Thoughts, feelings, or situations that might lead to a crisis",
          "warningSignals",
          "Warning signal",
        )}

        {renderSection(
          "Coping Strategies",
          "Things you can do on your own to help yourself feel better",
          "copingStrategies",
          "Coping strategy",
        )}

        {renderSection(
          "Support Contacts",
          "Friends and family members who can provide support",
          "supportContacts",
          "Contact name and phone",
        )}

        {renderSection(
          "Professional Contacts",
          "Mental health professionals and agencies",
          "professionalContacts",
          "Professional contact",
        )}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Environment Safety
            </CardTitle>
            <CardDescription>
              Steps to make your environment safer by removing or securing potential means of harm
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Describe steps to make your environment safer..."
              value={safetyPlan.environmentSafety}
              onChange={(e) => setSafetyPlan((prev) => ({ ...prev, environmentSafety: e.target.value }))}
              rows={4}
            />
          </CardContent>
        </Card>

        {renderSection(
          "Reasons to Live",
          "Things that are important to you and give your life meaning",
          "reasonsToLive",
          "Reason to live",
        )}

        <div className="flex justify-center">
          <Button onClick={savePlan} className="bg-primary hover:bg-primary/90">
            <Save className="w-4 h-4 mr-2" />
            Save Safety Plan
          </Button>
        </div>
      </div>
    </div>
  )
}
