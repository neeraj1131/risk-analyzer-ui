"use client"

import type { RiskData } from "@/types/analysis"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Scale, Bot } from "lucide-react"

interface OverviewTabProps {
  data: RiskData
}

export function OverviewTabNew({ data }: OverviewTabProps) {
  const {
    risk_score,
    risk_level,
    gemini_risk_score,
    risk_score_justification,
    justifications,
    mitigating_factors,
    analysis,
  } = data

  const getRiskColor = (level: string) => {
    switch (level) {
      case "Low Risk":
        return "bg-green-100 text-green-800"
      case "Moderate Risk":
        return "bg-yellow-100 text-yellow-800"
      case "High Risk":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Risk Assessment Overview</CardTitle>
          <CardDescription>Summary of the automated risk analysis.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium text-muted-foreground">Final Risk Score</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{risk_score}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium text-muted-foreground">Risk Level</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className={`text-lg ${getRiskColor(risk_level)}`}>{risk_level}</Badge>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium text-muted-foreground">Gemini Score</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{gemini_risk_score}</p>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-primary" /> AI Justification
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{risk_score_justification}</p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-red-500" /> Risk Factors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              {justifications.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-green-500" /> Mitigating Factors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              {mitigating_factors.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-gray-500" /> Quality Assurance
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="font-semibold">Analysis Confidence</p>
            <p className="text-muted-foreground">{data.quality_assurance?.analysis_confidence ?? "N/A"}</p>
          </div>
          <div>
            <p className="font-semibold">Data Quality Score</p>
            <p className="text-muted-foreground">{data.quality_assurance?.data_quality_score ?? "N/A"}</p>
          </div>
          <div>
            <p className="font-semibold">Data Completeness</p>
            <div className="space-y-1">
              {data.quality_assurance?.data_completeness ? (
                <div className="text-xs text-muted-foreground">
                  {Object.entries(data.quality_assurance?.data_completeness || {}).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${value ? 'bg-green-500' : 'bg-red-500'}`}></span>
                      <span className="capitalize">{key.replace(/_/g, ' ')}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">N/A</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-gray-500" /> Source Quality
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="font-semibold">Business Model Sources</p>
            <p className="text-muted-foreground">{data.analysis?.source_quality?.business_model_sources ?? "N/A"}</p>
          </div>
          <div>
            <p className="font-semibold">Executive Sources</p>
            <p className="text-muted-foreground">{data.analysis?.source_quality?.executive_sources ?? "N/A"}</p>
          </div>
          <div>
            <p className="font-semibold">Compliance Sources</p>
            <p className="text-muted-foreground">{data.analysis?.source_quality?.compliance_sources ?? "N/A"}</p>
          </div>
          <div>
            <p className="font-semibold">Governance Sources</p>
            <p className="text-muted-foreground">{data.analysis?.source_quality?.governance_sources ?? "N/A"}</p>
          </div>
          <div>
            <p className="font-semibold">Total Sources</p>
            <p className="text-muted-foreground">{data.analysis?.source_quality?.total_sources ?? "N/A"}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
