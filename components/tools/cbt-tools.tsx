"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Lightbulb, Target, CheckCircle } from "lucide-react"

interface ThoughtRecord {
  situation: string
  emotion: string
  automaticThought: string
  evidence: string
  balancedThought: string
}

export function CBTTools() {
  const [thoughtRecord, setThoughtRecord] = useState<ThoughtRecord>({
    situation: "",
    emotion: "",
    automaticThought: "",
    evidence: "",
    balancedThought: "",
  })

  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const handleInputChange = (field: keyof ThoughtRecord, value: string) => {
    setThoughtRecord((prev) => ({ ...prev, [field]: value }))

    // Mark step as completed if it has content
    const stepMap = {
      situation: 0,
      emotion: 1,
      automaticThought: 2,
      evidence: 3,
      balancedThought: 4,
    }

    const stepIndex = stepMap[field]
    if (value.trim() && !completedSteps.includes(stepIndex)) {
      setCompletedSteps((prev) => [...prev, stepIndex])
    }
  }

  const resetThoughtRecord = () => {
    setThoughtRecord({
      situation: "",
      emotion: "",
      automaticThought: "",
      evidence: "",
      balancedThought: "",
    })
    setCompletedSteps([])
  }

  const saveThoughtRecord = () => {
    // In a real app, this would save to a database
    console.log("Saving thought record:", thoughtRecord)
    alert("Thought record saved! This helps you track patterns over time.")
  }

  const copingStrategies = [
    {
      title: "Deep Breathing",
      description: "Use 4-7-8 breathing to calm your nervous system",
      steps: ["Inhale for 4 counts", "Hold for 7 counts", "Exhale for 8 counts", "Repeat 3-4 times"],
    },
    {
      title: "Grounding (5-4-3-2-1)",
      description: "Use your senses to stay present",
      steps: [
        "Name 5 things you can see",
        "Name 4 things you can touch",
        "Name 3 things you can hear",
        "Name 2 things you can smell",
        "Name 1 thing you can taste",
      ],
    },
    {
      title: "Progressive Muscle Relaxation",
      description: "Release physical tension systematically",
      steps: [
        "Tense your toes for 5 seconds, then relax",
        "Work your way up through each muscle group",
        "Notice the contrast between tension and relaxation",
        "End with your whole body feeling loose and calm",
      ],
    },
  ]

  return (
    <div className="space-y-6">
      <Tabs defaultValue="thought-record" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="thought-record" className="flex items-center gap-2">
            <Brain className="w-4 h-4" />
            Thought Record
          </TabsTrigger>
          <TabsTrigger value="coping-strategies" className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            Coping Strategies
          </TabsTrigger>
        </TabsList>

        <TabsContent value="thought-record" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                Thought Record
              </CardTitle>
              <CardDescription>
                Challenge negative thoughts by examining the evidence and finding more balanced perspectives
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Situation */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="situation" className="text-sm font-medium">
                    1. What was the situation?
                  </Label>
                  {completedSteps.includes(0) && <CheckCircle className="w-4 h-4 text-chart-4" />}
                </div>
                <Textarea
                  id="situation"
                  placeholder="Describe what happened objectively, like a camera would record it..."
                  value={thoughtRecord.situation}
                  onChange={(e) => handleInputChange("situation", e.target.value)}
                  className="min-h-[80px]"
                />
              </div>

              {/* Step 2: Emotion */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="emotion" className="text-sm font-medium">
                    2. What emotions did you feel?
                  </Label>
                  {completedSteps.includes(1) && <CheckCircle className="w-4 h-4 text-chart-4" />}
                </div>
                <Textarea
                  id="emotion"
                  placeholder="Name the emotions and rate their intensity (1-10)..."
                  value={thoughtRecord.emotion}
                  onChange={(e) => handleInputChange("emotion", e.target.value)}
                  className="min-h-[60px]"
                />
              </div>

              {/* Step 3: Automatic Thought */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="automaticThought" className="text-sm font-medium">
                    3. What thoughts went through your mind?
                  </Label>
                  {completedSteps.includes(2) && <CheckCircle className="w-4 h-4 text-chart-4" />}
                </div>
                <Textarea
                  id="automaticThought"
                  placeholder="What was your immediate, automatic thought? What did you tell yourself?"
                  value={thoughtRecord.automaticThought}
                  onChange={(e) => handleInputChange("automaticThought", e.target.value)}
                  className="min-h-[80px]"
                />
              </div>

              {/* Step 4: Evidence */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="evidence" className="text-sm font-medium">
                    4. What evidence supports or contradicts this thought?
                  </Label>
                  {completedSteps.includes(3) && <CheckCircle className="w-4 h-4 text-chart-4" />}
                </div>
                <Textarea
                  id="evidence"
                  placeholder="List facts that support AND contradict your automatic thought..."
                  value={thoughtRecord.evidence}
                  onChange={(e) => handleInputChange("evidence", e.target.value)}
                  className="min-h-[100px]"
                />
              </div>

              {/* Step 5: Balanced Thought */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="balancedThought" className="text-sm font-medium">
                    5. What would be a more balanced, realistic thought?
                  </Label>
                  {completedSteps.includes(4) && <CheckCircle className="w-4 h-4 text-chart-4" />}
                </div>
                <Textarea
                  id="balancedThought"
                  placeholder="Based on the evidence, what's a more balanced way to think about this?"
                  value={thoughtRecord.balancedThought}
                  onChange={(e) => handleInputChange("balancedThought", e.target.value)}
                  className="min-h-[80px]"
                />
              </div>

              {/* Progress */}
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Progress:</span>
                  <Badge variant="secondary">{completedSteps.length}/5 steps</Badge>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={resetThoughtRecord} size="sm">
                    Reset
                  </Button>
                  <Button onClick={saveThoughtRecord} size="sm" disabled={completedSteps.length < 5}>
                    Save Record
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="coping-strategies" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            {copingStrategies.map((strategy, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Lightbulb className="w-5 h-5 text-accent" />
                    {strategy.title}
                  </CardTitle>
                  <CardDescription>{strategy.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Steps:</p>
                    <ol className="space-y-1">
                      {strategy.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary font-medium min-w-[20px]">{stepIndex + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
