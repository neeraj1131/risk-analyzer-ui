"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  CheckCircle2,
  XCircle,
  Scale,
  ShieldCheck,
  Gavel,
  FileText,
  Users,
  Building,
  LinkIcon,
  Briefcase,
  GraduationCap,
  Sparkles,
  ArrowLeft,
} from "lucide-react"

// Type Definitions
interface OnboardingAssessment {
  onboarding_recommendation: string
  onboarding_risk_total: number
  timeline_expectation: string
  licensing_status: LicensingStatus
  legal_status: LegalSummary
  sales_talking_points: string[]
}
interface LicensingStatus {
  licenses_verified: boolean
  total_licenses_count: number
  has_key_licenses: {
    fincen_msb: boolean
    bitlicense: boolean
    international: boolean
  }
  business_types_detected: string[]
  license_types: string[]
  licenses_found: string[]
}
interface LegalSummary {
  total_disputes: number
  ongoing_disputes: number
  settled_disputes: number
  has_regulatory_actions: boolean
}
interface Individual {
  name: string
  title: string
  previous_roles: string
  education: string
  expertise: string
}
interface EvidenceSummary {
  executive_sources: { [key: string]: string }
  total_pages_analyzed: number
  success_rate: string
  pages_with_executive_info: number
  pages_with_compliance_info: number
  governance_sources: string[]
}
interface LegalCase {
  case_name: string
  filing_date?: string
  settlement_date?: string
  plaintiff?: string
  defendant?: string
  court_jurisdiction?: string
  current_status?: string
  allegations: string
  potential_impact?: string
  settlement_amount?: string
  outcome?: string
  significance?: string
}
interface LegalStatus {
  ongoing_cases: LegalCase[]
  settled_cases: LegalCase[]
  legal_victories: LegalCase[]
}
export interface RiskData {
  onboarding_assessment: OnboardingAssessment
  individuals: Individual[]
  evidence_summary: EvidenceSummary
  legal_disputes_details: LegalStatus
}
interface RiskAnalysisDashboardProps {
  data: RiskData
  onBack: () => void
  url: string
}

export default function RiskAnalysisDashboard({ data, onBack, url }: RiskAnalysisDashboardProps) {
  const { onboarding_assessment, individuals, evidence_summary, analysis } = data
  const legal_status = analysis.legal_disputes_details

  const getEvidenceForExecutive = (name: string) => {
    const sourceKey = Object.keys(evidence_summary.executive_sources).find((key) =>
      key.toLowerCase().includes(name.toLowerCase()),
    )
    // @ts-ignore
    return sourceKey ? evidence_summary.executive_sources[sourceKey] : null
  }

  const getRecommendationBadge = (recommendation: string) => {
    switch (recommendation?.toUpperCase()) {
      case "APPROVE":
        return <Badge className="bg-green-500 hover:bg-green-600 text-white">Approve</Badge>
      case "REVIEW":
        return <Badge variant="secondary">Review</Badge>
      case "DECLINE":
        return <Badge variant="destructive">Decline</Badge>
      default:
        return <Badge>{recommendation}</Badge>
    }
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
      <header className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Website Risk Analysis Report</h1>
          <p className="text-muted-foreground">
            A comprehensive overview for{" "}
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              {url}
            </a>
          </p>
        </div>
        <Button onClick={onBack} variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Search
        </Button>
      </header>
      <Tabs defaultValue="onboarding" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="onboarding">
            <Building className="w-4 h-4 mr-2" />
            Onboarding
          </TabsTrigger>
          <TabsTrigger value="individuals">
            <Users className="w-4 h-4 mr-2" />
            Individuals
          </TabsTrigger>
          <TabsTrigger value="legal">
            <Gavel className="w-4 h-4 mr-2" />
            Legal Status
          </TabsTrigger>
          <TabsTrigger value="evidence">
            <FileText className="w-4 h-4 mr-2" />
            Evidence
          </TabsTrigger>
        </TabsList>
        <TabsContent value="onboarding" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Onboarding Assessment</CardTitle>
              <CardDescription>Overall risk assessment and recommendation for onboarding.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base font-medium text-muted-foreground">Recommendation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {getRecommendationBadge(onboarding_assessment.onboarding_recommendation)}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base font-medium text-muted-foreground">Onboarding Risk Total</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{onboarding_assessment.onboarding_risk_total}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base font-medium text-muted-foreground">Timeline Expectation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{onboarding_assessment.timeline_expectation}</p>
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <ShieldCheck className="w-6 h-6 text-primary" /> Licensing Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Licenses Verified</span>
                      {onboarding_assessment.licensing_status.licenses_verified ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Total Licenses Found</span>
                      <Badge variant="secondary">{onboarding_assessment.licensing_status.total_licenses_count}</Badge>
                    </div>
                    <div className="space-y-2">
                      <span className="font-medium">Key Licenses</span>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>FinCEN MSB</span>
                        {onboarding_assessment.licensing_status.has_key_licenses.fincen_msb ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>BitLicense</span>
                        {onboarding_assessment.licensing_status.has_key_licenses.bitlicense ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>International</span>
                        {onboarding_assessment.licensing_status.has_key_licenses.international ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium">Detected Business Types</h4>
                    <div className="flex flex-wrap gap-2">
                      {onboarding_assessment.licensing_status.business_types_detected.map((type) => (
                        <Badge key={type} variant="outline">
                          {type.replace(/_/g, " ")}
                        </Badge>
                      ))}
                    </div>
                    <h4 className="font-medium pt-2">License Types</h4>
                    <div className="flex flex-wrap gap-2">
                      {onboarding_assessment.licensing_status.license_types.map((type) => (
                        <Badge key={type} variant="outline">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <h4 className="font-medium mb-2">
                      Found Licenses ({onboarding_assessment.licensing_status.licenses_found.length})
                    </h4>
                    <div className="max-h-40 overflow-y-auto rounded-md border p-2 text-sm text-muted-foreground">
                      <ul className="list-disc list-inside">
                        {onboarding_assessment.licensing_status.licenses_found.map((license) => (
                          <li key={license}>{license}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Scale className="w-6 h-6 text-primary" /> Legal &amp; Compliance
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium">Legal Status</h4>
                    <div className="text-sm text-muted-foreground mt-2 space-y-1">
                      <p>Total Disputes: {onboarding_assessment.legal_status.total_disputes}</p>
                      <p>Ongoing Disputes: {onboarding_assessment.legal_status.ongoing_disputes}</p>
                      <p>Settled Disputes: {onboarding_assessment.legal_status.settled_disputes}</p>
                      <p>
                        Regulatory Actions: {onboarding_assessment.legal_status.has_regulatory_actions ? "Yes" : "No"}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium">Sales Talking Points</h4>
                    <ul className="list-disc list-inside mt-2 text-sm text-muted-foreground">
                      {onboarding_assessment.sales_talking_points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="individuals" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Individuals</CardTitle>
              <CardDescription>Key executives and their professional background.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {individuals.map((individual) => {
                const evidenceUrl = getEvidenceForExecutive(individual.name)
                return (
                  <Card key={individual.name}>
                    <CardHeader>
                      <CardTitle>{individual.name}</CardTitle>
                      <CardDescription>{individual.title}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm space-y-4">
                      <div className="flex items-start gap-3">
                        <Briefcase className="w-4 h-4 mt-1 text-muted-foreground" />
                        <div>
                          <h4 className="font-semibold">Previous Roles</h4>
                          <p className="text-muted-foreground">{individual.previous_roles}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <GraduationCap className="w-4 h-4 mt-1 text-muted-foreground" />
                        <div>
                          <h4 className="font-semibold">Education</h4>
                          <p className="text-muted-foreground">{individual.education}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-4 h-4 mt-1 text-muted-foreground" />
                        <div>
                          <h4 className="font-semibold">Expertise</h4>
                          <p className="text-muted-foreground">{individual.expertise}</p>
                        </div>
                      </div>
                      {evidenceUrl && (
                        <div className="flex items-center gap-3 pt-2">
                          <LinkIcon className="w-4 h-4 text-muted-foreground" />
                          <a
                            href={evidenceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            View Evidence Source
                          </a>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="legal" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Legal Status Details</CardTitle>
              <CardDescription>In-depth information on ongoing and settled legal cases.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="ongoing-cases">
                  <AccordionTrigger>Ongoing Cases ({legal_status.ongoing_cases.length})</AccordionTrigger>
                  <AccordionContent className="space-y-4 pt-4">
                    {legal_status.ongoing_cases.map((c, i) => (
                      <Card key={i}>
                        <CardHeader>
                          <CardTitle>{c.case_name}</CardTitle>
                          <CardDescription>Filed on: {c.filing_date}</CardDescription>
                        </CardHeader>
                        <CardContent className="text-sm space-y-2">
                          <p>
                            <span className="font-semibold">Plaintiff:</span> {c.plaintiff}
                          </p>
                          <p>
                            <span className="font-semibold">Defendant:</span> {c.defendant}
                          </p>
                          <p>
                            <span className="font-semibold">Jurisdiction:</span> {c.court_jurisdiction}
                          </p>
                          <p>
                            <span className="font-semibold">Status:</span> <Badge>{c.current_status}</Badge>
                          </p>
                          <p className="pt-2">
                            <span className="font-semibold">Allegations:</span> {c.allegations}
                          </p>
                          <p className="pt-2">
                            <span className="font-semibold">Potential Impact:</span> {c.potential_impact}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="settled-cases">
                  <AccordionTrigger>Settled Cases ({legal_status.settled_cases.length})</AccordionTrigger>
                  <AccordionContent className="space-y-4 pt-4">
                    {legal_status.settled_cases.map((c, i) => (
                      <Card key={i}>
                        <CardHeader>
                          <CardTitle>{c.case_name}</CardTitle>
                          <CardDescription>Settled on: {c.settlement_date}</CardDescription>
                        </CardHeader>
                        <CardContent className="text-sm space-y-2">
                          <p>
                            <span className="font-semibold">Settlement:</span> {c.settlement_amount}
                          </p>
                          <p>
                            <span className="font-semibold">Outcome:</span> {c.outcome}
                          </p>
                          <p className="pt-2">
                            <span className="font-semibold">Allegations:</span> {c.allegations}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="legal-victories">
                  <AccordionTrigger>Legal Victories ({legal_status.legal_victories.length})</AccordionTrigger>
                  <AccordionContent className="space-y-4 pt-4">
                    {legal_status.legal_victories.map((v, i) => (
                      <Card key={i}>
                        <CardHeader>
                          <CardTitle>{v.case_name}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm space-y-2">
                          <p>
                            <span className="font-semibold">Outcome:</span> {v.outcome}
                          </p>
                          <p className="pt-2">
                            <span className="font-semibold">Significance:</span> {v.significance}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="evidence" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Evidence Summary</CardTitle>
              <CardDescription>Source materials and analysis metrics.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Pages Analyzed</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{evidence_summary.total_pages_analyzed}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{evidence_summary.success_rate}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Executive Info</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{evidence_summary.pages_with_executive_info}</p>
                    <p className="text-xs text-muted-foreground">pages</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Compliance Info</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{evidence_summary.pages_with_compliance_info}</p>
                    <p className="text-xs text-muted-foreground">pages</p>
                  </CardContent>
                </Card>
              </div>
              <div>
                <h3 className="font-semibold mb-2">
                  Governance Sources ({evidence_summary.governance_sources.length})
                </h3>
                <div className="max-h-60 overflow-y-auto rounded-md border p-3 space-y-2">
                  {evidence_summary.governance_sources.map((url, i) => (
                    <a
                      key={i}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline block truncate"
                    >
                      {url}
                    </a>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
