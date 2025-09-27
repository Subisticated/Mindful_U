"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { BreathingExercise } from "@/components/tools/breathing-exercise"
import { MeditationGuide } from "@/components/tools/meditation-guide"
import { CBTTools } from "@/components/tools/cbt-tools"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wind, Brain, Target, Clock, Users } from "lucide-react"

const toolCategories = [
  {
    id: "breathing",
    name: "Breathing",
    icon: Wind,
    description: "Calm your nervous system",
    tools: ["4-4-6 Breathing", "Box Breathing", "Belly Breathing"],
  },
  {
    id: "meditation",
    name: "Meditation",
    icon: Brain,
    description: "Mindfulness and relaxation",
    tools: ["Basic Mindfulness", "Body Scan", "Stress Relief"],
  },
  {
    id: "cbt",
    name: "CBT Tools",
    icon: Target,
    description: "Challenge negative thoughts",
    tools: ["Thought Record", "Coping Strategies", "Mood Tracking"],
  },
]

export default function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState("breathing")
  const [selectedMeditation, setSelectedMeditation] = useState("mindfulness-basic")

  const handleToolComplete = () => {
    // Could track completion, show celebration, etc.
    console.log("Tool completed!")
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Self-Help Tools"
        description="Evidence-based techniques to help you manage stress, anxiety, and improve your mental wellbeing."
      >
        <Badge variant="secondary" className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          Available offline
        </Badge>
      </PageHeader>

      {/* Quick Access Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {toolCategories.map((category) => {
          const Icon = category.icon
          return (
            <Card
              key={category.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                activeCategory === category.id ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-medium">{category.name}</CardTitle>
                    <CardDescription className="text-xs">{category.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1">
                  {category.tools.slice(0, 2).map((tool, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tool}
                    </Badge>
                  ))}
                  {category.tools.length > 2 && (
                    <Badge variant="secondary" className="text-xs">
                      +{category.tools.length - 2}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Tool Content */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="breathing" className="flex items-center gap-2">
            <Wind className="w-4 h-4" />
            Breathing
          </TabsTrigger>
          <TabsTrigger value="meditation" className="flex items-center gap-2">
            <Brain className="w-4 h-4" />
            Meditation
          </TabsTrigger>
          <TabsTrigger value="cbt" className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            CBT Tools
          </TabsTrigger>
        </TabsList>

        <TabsContent value="breathing" className="space-y-6">
          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold">Breathing Exercises</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Controlled breathing is one of the fastest ways to activate your body's relaxation response and reduce
              stress and anxiety.
            </p>
          </div>
          <BreathingExercise onComplete={handleToolComplete} />
        </TabsContent>

        <TabsContent value="meditation" className="space-y-6">
          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold">Guided Meditation</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Meditation helps train your mind to focus and redirect thoughts, reducing stress and improving emotional
              wellbeing.
            </p>

            {/* Meditation Selection */}
            <div className="flex justify-center gap-2 flex-wrap">
              <Button
                variant={selectedMeditation === "mindfulness-basic" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedMeditation("mindfulness-basic")}
              >
                Basic Mindfulness (5 min)
              </Button>
              <Button
                variant={selectedMeditation === "body-scan" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedMeditation("body-scan")}
              >
                Body Scan (10 min)
              </Button>
              <Button
                variant={selectedMeditation === "stress-relief" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedMeditation("stress-relief")}
              >
                Stress Relief (7 min)
              </Button>
            </div>
          </div>
          <MeditationGuide sessionId={selectedMeditation} onComplete={handleToolComplete} />
        </TabsContent>

        <TabsContent value="cbt" className="space-y-6">
          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold">Cognitive Behavioral Tools</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              CBT techniques help you identify and change negative thought patterns, developing healthier ways of
              thinking and coping.
            </p>
          </div>
          <CBTTools />
        </TabsContent>
      </Tabs>

      {/* Usage Tips */}
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Users className="w-5 h-5 text-accent" />
            Tips for Success
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p className="font-medium">Getting Started:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Start with shorter sessions (5 minutes)</li>
                <li>• Practice regularly, even if just for a few minutes</li>
                <li>• Find a quiet, comfortable space</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-medium">Building the Habit:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Set a consistent time each day</li>
                <li>• Use tools when you feel stressed</li>
                <li>• Track your progress and celebrate small wins</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
