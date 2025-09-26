"use client"

import type { RiskData } from "@/types/analysis"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CheckCircle2, XCircle, Globe, ShieldCheck, Eye, Gavel } from "lucide-react"

// Helper function to render status badges and descriptions
const renderStatus = (statusText: string | undefined) => {
  if (!statusText) {
    return <p className="text-muted-foreground text-sm">Not available.</p>
  }

  const getBadge = () => {
    const lowerStatus = statusText.toLowerCase()
    if (lowerStatus.startsWith("ongoing")) {
      return <Badge variant="secondary">Ongoing</Badge>
    }
    if (lowerStatus.startsWith("settled")) {
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Settled</Badge>
    }
    if (lowerStatus.startsWith("partial victory")) {
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Partial Victory</Badge>
    }
    const keyword = statusText.split(".")[0]
    return <Badge>{keyword}</Badge>
  }

  const getDescription = () => {
    const parts = statusText.split(".")
    if (parts.length > 1) {
      return parts.slice(1).join(".").trim()
    }
    return ""
  }

  const description = getDescription()

  return (
    <div>
      {getBadge()}
      {description && <p className="text-muted-foreground text-sm mt-2">{description}</p>}
    </div>
  )
}

interface ComplianceDetailTabProps {
  data: RiskData
}

export function ComplianceDetailTab({ data }: ComplianceDetailTabProps) {
  const { analysis } = data
  const {
    transparency_analysis,
    jurisdictional_analysis,
    compliance_analysis,
    compliance_certifications,
    legal_disputes_details,
  } = analysis

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-6 h-6 text-primary" /> Transparency Analysis
          </CardTitle>
          <CardDescription>Assessment of the entity's openness and availability of information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-medium text-muted-foreground">Transparency Score</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold">{transparency_analysis.transparency_score}%</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-medium text-muted-foreground">Transparency Level</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary" className="text-lg">
                  {transparency_analysis.transparency_level}
                </Badge>
              </CardContent>
            </Card>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" /> Found Indicators (
                {transparency_analysis.found_indicators.length})
              </h4>
              <div className="max-h-40 overflow-y-auto rounded-md border p-2 text-sm text-muted-foreground space-y-1">
                {transparency_analysis.found_indicators.map((indicator) => (
                  <p key={indicator}>{indicator}</p>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-500" /> Missing Indicators (
                {transparency_analysis.missing_indicators.length})
              </h4>
              <div className="max-h-40 overflow-y-auto rounded-md border p-2 text-sm text-muted-foreground space-y-1">
                {transparency_analysis.missing_indicators.map((indicator) => (
                  <p key={indicator}>{indicator}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-4">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-500" /> Compliance Certifications
            </h4>
            <div className="flex flex-wrap gap-2">
              {transparency_analysis.compliance_certifications?.length > 0 ? (
                transparency_analysis.compliance_certifications.map((cert) => (
                  <Badge key={cert} variant="secondary">
                    {cert}
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No certifications found in transparency data.</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-6 h-6 text-blue-500" /> Jurisdictional Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Risk Score</span>
              <Badge variant="destructive">{jurisdictional_analysis.jurisdictional_risk_score}</Badge>
            </div>
            <div>
              <h4 className="font-semibold mb-2">
                Operational Regions ({jurisdictional_analysis.operational_regions.length})
              </h4>
              <div className="max-h-40 overflow-y-auto rounded-md border p-2 text-sm text-muted-foreground flex flex-wrap gap-2">
                {jurisdictional_analysis.operational_regions.map((region) => (
                  <Badge key={region} variant="outline">
                    {region}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">
                Sanctioned Regions ({jurisdictional_analysis.sanctioned_regions.length})
              </h4>
              <p className="text-sm text-muted-foreground">
                {jurisdictional_analysis.sanctioned_regions.length > 0
                  ? jurisdictional_analysis.sanctioned_regions.join(", ")
                  : "None identified."}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-green-500" /> Compliance Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Certifications Found</span>
              {compliance_analysis.certifications_found ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">Compliance Benefit</span>
              <Badge variant="secondary">{compliance_analysis.compliance_benefit}</Badge>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Compliance Certifications ({compliance_certifications.length})</h4>
              <div className="max-h-40 overflow-y-auto rounded-md border p-2 text-sm text-muted-foreground flex flex-wrap gap-2">
                {compliance_certifications.length > 0 ? (
                  compliance_certifications.map((cert) => (
                    <Badge key={cert} variant="outline">
                      {cert}
                    </Badge>
                  ))
                ) : (
                  <p>No certifications listed.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gavel className="w-6 h-6 text-primary" /> Legal & Regulatory Status
          </CardTitle>
          <CardDescription>Detailed breakdown of legal disputes, regulatory actions, and case history.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Legal Risk Score</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{legal_disputes_details.legal_risk_score}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Disputes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{legal_disputes_details.total_disputes}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Ongoing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{legal_disputes_details.ongoing_disputes}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Settled</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{legal_disputes_details.settled_disputes}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Reg. Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{legal_disputes_details.has_regulatory_actions ? "Yes" : "No"}</p>
              </CardContent>
            </Card>
          </div>

          <Accordion type="single" collapsible className="w-full" defaultValue="ongoing-cases">
            <AccordionItem value="ongoing-cases">
              <AccordionTrigger>Ongoing Cases ({legal_disputes_details.ongoing_cases.length})</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                {legal_disputes_details.ongoing_cases.map((c, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <CardTitle className="text-base">{c.case_name}</CardTitle>
                      <CardDescription>Filed on: {c.filing_date}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm space-y-4">
                      <div>
                        <p className="font-semibold mb-1">Status</p>
                        {renderStatus(c.current_status)}
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Allegations</p>
                        <p className="text-muted-foreground">{c.allegations}</p>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Potential Impact</p>
                        <p className="text-muted-foreground">{c.potential_impact}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="settled-cases">
              <AccordionTrigger>Settled Cases ({legal_disputes_details.settled_cases.length})</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                {legal_disputes_details.settled_cases.map((c, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <CardTitle className="text-base">{c.case_name}</CardTitle>
                      <CardDescription>Settled on: {c.settlement_date}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm space-y-4">
                      <div>
                        <p className="font-semibold mb-1">Settlement</p>
                        <p className="text-muted-foreground">{c.settlement_amount}</p>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Outcome</p>
                        {renderStatus(c.outcome)}
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Allegations</p>
                        <p className="text-muted-foreground">{c.allegations}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="legal-victories">
              <AccordionTrigger>Legal Victories ({legal_disputes_details.legal_victories.length})</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                {legal_disputes_details.legal_victories.map((v, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <CardTitle className="text-base">{v.case_name}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-4">
                      <div>
                        <p className="font-semibold mb-1">Outcome</p>
                        {renderStatus(v.outcome)}
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Significance</p>
                        <p className="text-muted-foreground">{v.significance}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  )
}
