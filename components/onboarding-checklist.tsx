"use client"

import type React from "react"

import type { OnboardingAssessment, LegalDisputesDetails } from "@/types/analysis"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, AlertTriangle, FileText, Info, ListChecks } from "lucide-react"

interface OnboardingChecklistProps {
  assessment: OnboardingAssessment
  legalDetails: LegalDisputesDetails
}

const getRecommendationBadge = (recommendation: string) => {
  switch (recommendation?.toUpperCase()) {
    case "APPROVE":
      return <Badge className="bg-green-500 hover:bg-green-600 text-white text-base px-4 py-1">Approve</Badge>
    case "REVIEW":
      return (
        <Badge variant="secondary" className="text-base px-4 py-1">
          Review
        </Badge>
      )
    case "DECLINE":
      return (
        <Badge variant="destructive" className="text-base px-4 py-1">
          Decline
        </Badge>
      )
    default:
      return <Badge>{recommendation}</Badge>
  }
}

const ChecklistItem = ({
  title,
  status,
  children,
}: { title: string; status: "pass" | "fail" | "review"; children: React.ReactNode }) => {
  const statusIcons = {
    pass: <CheckCircle2 className="w-6 h-6 text-green-500" />,
    fail: <XCircle className="w-6 h-6 text-red-500" />,
    review: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
  }
  return (
    <div className="flex items-start space-x-4">
      <div className="mt-1">{statusIcons[status]}</div>
      <div className="flex-1">
        <h4 className="font-semibold text-lg">{title}</h4>
        <div className="text-muted-foreground text-sm">{children}</div>
      </div>
    </div>
  )
}

export function OnboardingChecklist({ assessment, legalDetails }: OnboardingChecklistProps) {
  if (!assessment || !legalDetails) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Onboarding Checklist</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Onboarding assessment data is not available.</p>
        </CardContent>
      </Card>
    )
  }

  const {
    onboarding_recommendation,
    onboarding_risk_total,
    timeline_expectation,
    prohibited_industries,
    sanctions_exposure,
    licensing_status,
    legal_status,
    sales_talking_points,
    required_documentation,
  } = assessment

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Onboarding Summary</CardTitle>
          <CardDescription>Overall recommendation and key metrics for this entity.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium text-muted-foreground">Recommendation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getRecommendationBadge(onboarding_recommendation)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium text-muted-foreground">Onboarding Risk Score</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{onboarding_risk_total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium text-muted-foreground">Timeline Expectation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-semibold">{timeline_expectation}</p>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ListChecks className="w-6 h-6 text-primary" /> Onboarding Checklist
          </CardTitle>
          <CardDescription>Status of key compliance and risk checks.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <ChecklistItem
            title="Prohibited Industries"
            status={prohibited_industries.detected.length === 0 ? "pass" : "fail"}
          >
            <p>{prohibited_industries.detected.length} prohibited industries detected.</p>
          </ChecklistItem>

          <ChecklistItem
            title="Sanctions Exposure"
            status={sanctions_exposure.exposure_types.length === 0 ? "pass" : "fail"}
          >
            <p>{sanctions_exposure.exposure_types.length} types of sanctions exposure found.</p>
          </ChecklistItem>

          <ChecklistItem title="Licensing Status" status={licensing_status.licenses_verified ? "pass" : "review"}>
            <Accordion type="single" collapsible>
              <AccordionItem value="licensing" className="border-none">
                <AccordionTrigger className="pt-0 text-sm -mt-1">
                  {licensing_status.total_licenses_count} licenses found.{" "}
                  {licensing_status.licenses_verified ? "All verified." : "Verification needed."}
                </AccordionTrigger>
                <AccordionContent className="pt-4">
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <h5 className="font-semibold">Key Licenses</h5>
                      <p>FinCEN MSB: {licensing_status.has_key_licenses.fincen_msb ? "Yes" : "No"}</p>
                      <p>BitLicense: {licensing_status.has_key_licenses.bitlicense ? "Yes" : "No"}</p>
                      <p>International: {licensing_status.has_key_licenses.international ? "Yes" : "No"}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold">Found Licenses ({licensing_status.licenses_found.length})</h5>
                      <div className="max-h-32 overflow-y-auto border rounded-md p-2 mt-1">
                        <ul className="list-disc list-inside">
                          {licensing_status.licenses_found.map((l) => (
                            <li key={l}>{l}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ChecklistItem>

          <ChecklistItem
            title="Legal & Regulatory Status"
            status={legal_status.total_disputes > 0 || legal_status.has_regulatory_actions ? "review" : "pass"}
          >
            <Accordion type="single" collapsible>
              <AccordionItem value="legal" className="border-none">
                <AccordionTrigger className="pt-0 text-sm -mt-1">
                  {legal_status.total_disputes} total disputes found.{" "}
                  {legal_status.has_regulatory_actions ? "Has regulatory actions." : "No regulatory actions."}
                </AccordionTrigger>
                <AccordionContent className="pt-4 text-sm space-y-4">
                  <div>
                    <h5 className="font-semibold">Ongoing Cases ({legalDetails.ongoing_cases.length})</h5>
                    {legalDetails.ongoing_cases.map((c) => (
                      <p key={c.case_name} className="truncate">
                        - {c.case_name}
                      </p>
                    ))}
                  </div>
                  <div>
                    <h5 className="font-semibold">Settled Cases ({legalDetails.settled_cases.length})</h5>
                    {legalDetails.settled_cases.map((c) => (
                      <p key={c.case_name} className="truncate">
                        - {c.case_name}
                      </p>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ChecklistItem>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" /> Sales Talking Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {sales_talking_points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-500" /> Required Documentation
            </CardTitle>
          </CardHeader>
          <CardContent>
            {required_documentation.length > 0 ? (
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                {required_documentation.map((doc, i) => (
                  <li key={i}>{doc}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No specific documentation required at this stage.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
