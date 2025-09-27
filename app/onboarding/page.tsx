"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PageHeader } from "@/components/page-header"
import { DiagnosticQuestionnaire } from "@/components/onboarding/diagnostic-questionnaire"
import { ResultsSummary } from "@/components/onboarding/results-summary"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Shield, Users } from "lucide-react"

type OnboardingStep = "welcome" | "questionnaire" | "results"

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("welcome")
  const [assessmentResults, setAssessmentResults] = useState<Record<string, number>>({})
  const router = useRouter()

  const handleStartAssessment = () => {
    setCurrentStep("questionnaire")
  }

  const handleAssessmentComplete = (results: Record<string, number>) => {
    setAssessmentResults(results)
    // Store results in localStorage for personalization
    localStorage.setItem("mindcare_assessment", JSON.stringify(results))
    setCurrentStep("results")
  }

  const handleContinue = () => {
    // Mark onboarding as complete
    localStorage.setItem("mindcare_onboarded", "true")
    router.push("/")
  }

  if (currentStep === "questionnaire") {
    return (
      <div className="space-y-8">
        <PageHeader
          title="Mental Health Assessment"
          description="This brief questionnaire helps us understand your current wellbeing and personalize your experience."
        />
        <DiagnosticQuestionnaire onComplete={handleAssessmentComplete} />
      </div>
    )
  }

  if (currentStep === "results") {
    return (
      <div className="space-y-8">
        <PageHeader
          title="Assessment Complete"
          description="Thank you for completing the assessment. Here's your personalized mental health profile."
        />
        <ResultsSummary results={assessmentResults} onContinue={handleContinue} />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Welcome to Mindful U"
        description="Your journey to better mental health starts here. Let's get to know you better."
      />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Welcome Message */}
        <Card className="text-center">
          <CardHeader className="pb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-xl">Let's Start Your Mental Health Journey</CardTitle>
            <CardDescription className="text-pretty max-w-2xl mx-auto">
              We'll begin with a brief assessment to understand your current wellbeing and create a personalized
              experience just for you.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Features Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Private & Secure</CardTitle>
              <CardDescription>
                Your responses are confidential and stored securely. We prioritize your privacy above all.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="text-lg">Personalized Care</CardTitle>
              <CardDescription>
                Get recommendations and tools tailored specifically to your mental health needs and goals.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-chart-3" />
              </div>
              <CardTitle className="text-lg">Expert Support</CardTitle>
              <CardDescription>
                Access professional resources and connect with counselors when you need additional support.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Assessment Info */}
        <Card>
          <CardHeader>
            <CardTitle>About the Assessment</CardTitle>
            <CardDescription>
              This 5-minute questionnaire uses clinically validated tools to assess your mental health
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-bold text-primary">8</p>
                <p className="text-sm text-muted-foreground">Questions</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-bold text-accent">5</p>
                <p className="text-sm text-muted-foreground">Minutes</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-2xl font-bold text-chart-3">100%</p>
                <p className="text-sm text-muted-foreground">Private</p>
              </div>
            </div>

            <div className="text-center pt-4">
              <Button onClick={handleStartAssessment} size="lg" className="px-8">
                Start Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
