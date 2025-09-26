"use client"

import type { RiskData } from "@/types/analysis"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { OnboardingChecklist } from "./onboarding-checklist"
import { OverviewTabNew } from "./overview-tab-new"
import { CompanyAnalysisTabNew } from "./company-analysis-tab-new"
import { NegativeNewsTab } from "./negative-news-tab"
import { ComplianceDetailTab } from "./compliance-detail-tab"
import { ListChecks, LayoutGrid, Building, Newspaper, ShieldCheck } from "lucide-react"

interface RiskAnalysisReportProps {
  data: RiskData
  url: string
  onBack: () => void
}

export function RiskAnalysisReport({ data, url, onBack }: RiskAnalysisReportProps) {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Risk Analysis Report</h1>
          <p className="text-muted-foreground">{url}</p>
        </div>
        <button onClick={onBack} className="text-sm font-medium text-primary hover:underline">
          &larr; Back to Dashboard
        </button>
      </header>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="overview">
            <LayoutGrid className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="company">
            <Building className="w-4 h-4 mr-2" />
            Company
          </TabsTrigger>
          <TabsTrigger value="onboarding">
            <ListChecks className="w-4 h-4 mr-2" />
            Onboarding
          </TabsTrigger>
          <TabsTrigger value="compliance">
            <ShieldCheck className="w-4 h-4 mr-2" />
            Compliance
          </TabsTrigger>
          <TabsTrigger value="news">
            <Newspaper className="w-4 h-4 mr-2" />
            Negative News
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <OverviewTabNew data={data} />
        </TabsContent>
        <TabsContent value="company" className="mt-6">
          <CompanyAnalysisTabNew data={data} />
        </TabsContent>
        <TabsContent value="onboarding" className="mt-6">
          <OnboardingChecklist
            assessment={data.onboarding_assessment}
            legalDetails={data.analysis?.legal_disputes_details}
          />
        </TabsContent>
        <TabsContent value="compliance" className="mt-6">
          <ComplianceDetailTab data={data} />
        </TabsContent>
        <TabsContent value="news" className="mt-6">
          <NegativeNewsTab relevant_entities={data.relevant_entities} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
