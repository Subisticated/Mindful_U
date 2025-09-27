"use client"

import { useState } from "react"
import { Heart, Wind, Palette, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const copingTechniques = [
  {
    id: "breathing",
    title: "5-4-3-2-1 Grounding",
    description: "Use your senses to ground yourself in the present moment",
    icon: Wind,
    steps: [
      "Name 5 things you can see",
      "Name 4 things you can touch",
      "Name 3 things you can hear",
      "Name 2 things you can smell",
      "Name 1 thing you can taste",
    ],
  },
  {
    id: "box-breathing",
    title: "Box Breathing",
    description: "Calm your nervous system with structured breathing",
    icon: Heart,
    steps: [
      "Breathe in for 4 counts",
      "Hold for 4 counts",
      "Breathe out for 4 counts",
      "Hold for 4 counts",
      "Repeat 4-6 times",
    ],
  },
  {
    id: "progressive-muscle",
    title: "Progressive Muscle Relaxation",
    description: "Release tension by tensing and relaxing muscle groups",
    icon: Palette,
    steps: [
      "Start with your toes - tense for 5 seconds, then relax",
      "Move to your calves - tense and relax",
      "Continue with thighs, abdomen, arms",
      "Finish with shoulders, neck, and face",
      "Notice the difference between tension and relaxation",
    ],
  },
  {
    id: "positive-self-talk",
    title: "Positive Self-Talk",
    description: "Replace negative thoughts with supportive ones",
    icon: MessageSquare,
    steps: [
      "Notice the negative thought",
      "Challenge its accuracy",
      'Replace with: "This feeling will pass"',
      'Add: "I am safe right now"',
      'Remind yourself: "I have overcome challenges before"',
    ],
  },
]

export function ImmediateCoping() {
  const [activeExercise, setActiveExercise] = useState<string | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [timer, setTimer] = useState(0)

  const startExercise = (exerciseId: string) => {
    setActiveExercise(exerciseId)
    setCurrentStep(0)
    setIsActive(true)
    setTimer(0)
  }

  const nextStep = () => {
    const exercise = copingTechniques.find((t) => t.id === activeExercise)
    if (exercise && currentStep < exercise.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      completeExercise()
    }
  }

  const completeExercise = () => {
    setActiveExercise(null)
    setCurrentStep(0)
    setIsActive(false)
    setTimer(0)
  }

  const currentExercise = copingTechniques.find((t) => t.id === activeExercise)

  if (activeExercise && currentExercise) {
    const progress = ((currentStep + 1) / currentExercise.steps.length) * 100

    return (
      <div className="max-w-2xl mx-auto">
        <Card className="border-primary/20">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <currentExercise.icon className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="text-2xl">{currentExercise.title}</CardTitle>
            <CardDescription>{currentExercise.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>
                  Step {currentStep + 1} of {currentExercise.steps.length}
                </span>
                <span>{Math.round(progress)}% complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="text-center py-8">
              <p className="text-lg font-medium text-foreground mb-4">{currentExercise.steps[currentStep]}</p>
            </div>

            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={completeExercise}>
                Stop Exercise
              </Button>
              <Button onClick={nextStep} className="bg-primary hover:bg-primary/90">
                {currentStep < currentExercise.steps.length - 1 ? "Next Step" : "Complete"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Immediate Coping Strategies</h2>
        <p className="text-muted-foreground">Quick techniques to help you feel better right now</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {copingTechniques.map((technique) => (
          <Card key={technique.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <technique.icon className="w-8 h-8 text-primary" />
                <div>
                  <CardTitle className="text-lg">{technique.title}</CardTitle>
                  <CardDescription>{technique.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button onClick={() => startExercise(technique.id)} className="w-full bg-primary hover:bg-primary/90">
                Start Exercise
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-red-50 border-red-200">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="font-semibold text-red-800 mb-2">If you're in immediate danger</h3>
            <p className="text-red-700 mb-4">Don't wait - reach out for help right now</p>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => (window.location.href = "tel:988")} className="bg-red-600 hover:bg-red-700">
                Call 988
              </Button>
              <Button
                onClick={() => (window.location.href = "tel:911")}
                variant="outline"
                className="border-red-300 text-red-700 hover:bg-red-50"
              >
                Call 911
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
