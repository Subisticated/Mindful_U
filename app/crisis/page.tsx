import { AlertTriangle, Phone, Shield, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EmergencyContacts } from "@/components/crisis/emergency-contacts"
import { SafetyPlan } from "@/components/crisis/safety-plan"
import { ImmediateCoping } from "@/components/crisis/immediate-coping"
import { PageHeader } from "@/components/page-header"

export default function CrisisPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <PageHeader
        title="Crisis Support"
        description="Immediate help and resources for mental health emergencies"
        icon={AlertTriangle}
      />

      <div className="mb-8">
        <Card className="bg-red-50 border-red-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <AlertTriangle className="w-8 h-8 text-red-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-red-800 mb-1">Crisis Alert</h3>
                <p className="text-red-700">
                  If you're having thoughts of suicide or self-harm, please reach out for help immediately. You are not
                  alone, and support is available 24/7.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="emergency" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="emergency" className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Emergency Contacts
          </TabsTrigger>
          <TabsTrigger value="coping" className="flex items-center gap-2">
            <Heart className="w-4 h-4" />
            Immediate Coping
          </TabsTrigger>
          <TabsTrigger value="safety" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Safety Plan
          </TabsTrigger>
        </TabsList>

        <TabsContent value="emergency">
          <EmergencyContacts />
        </TabsContent>

        <TabsContent value="coping">
          <ImmediateCoping />
        </TabsContent>

        <TabsContent value="safety">
          <SafetyPlan />
        </TabsContent>
      </Tabs>
    </div>
  )
}
