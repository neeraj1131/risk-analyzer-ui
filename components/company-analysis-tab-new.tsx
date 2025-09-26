"use client"

import type { RiskData } from "@/types/analysis"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Briefcase, Users, LinkIcon, GraduationCap, Sparkles } from "lucide-react"

interface CompanyAnalysisTabProps {
  data: RiskData
}

export function CompanyAnalysisTabNew({ data }: CompanyAnalysisTabProps) {
  const { analysis, individuals } = data
  const { evidence_summary } = analysis

  // Debug: Log the data for verification
  console.log('CompanyAnalysisTabNew - evidence_summary:', evidence_summary)
  console.log('CompanyAnalysisTabNew - individuals:', individuals)

  // Enhanced fuzzy matching logic for executive names
  const getEvidenceForExecutive = (individualName: string): string | null => {
    if (!evidence_summary?.executive_sources) {
      return null
    }

    // First try simple matching
    for (const [key, value] of Object.entries(evidence_summary.executive_sources)) {
      if (key.toLowerCase().includes(individualName.toLowerCase())) {
        console.log(`Match found: ${individualName} -> ${key} -> ${value}`)
        return value as string
      }
    }

    // Then try fuzzy matching as fallback
    const normalizedIndividualName = normalizeNameForMatching(individualName)
    const individualWords = normalizedIndividualName.split(' ')
    
    let bestMatch = null
    let bestScore = 0
    
    for (const [key, value] of Object.entries(evidence_summary.executive_sources)) {
      const score = calculateMatchScore(individualWords, key)
      if (score > bestScore && score > 0.7) { // Threshold for good match
        bestMatch = value as string
        bestScore = score
      }
    }
    
    if (bestMatch) {
      console.log(`Fuzzy match found: ${individualName} -> ${bestMatch}`)
    }
    
    return bestMatch
  }

  // Helper function to normalize names for matching
  const normalizeNameForMatching = (name: string): string => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s]/g, '') // Remove punctuation
      .replace(/\s+/g, ' ') // Normalize whitespace
  }

  // Calculate match score between individual name words and executive key
  const calculateMatchScore = (individualWords: string[], executiveKey: string): number => {
    const normalizedKey = normalizeNameForMatching(executiveKey)
    const keyWords = normalizedKey.split(/\s+/)
    
    let totalScore = 0
    let matchedWords = 0

    for (const individualWord of individualWords) {
      let bestWordScore = 0
      
      for (const keyWord of keyWords) {
        const wordScore = calculateWordSimilarity(individualWord, keyWord)
        bestWordScore = Math.max(bestWordScore, wordScore)
      }
      
      if (bestWordScore > 0.5) {
        totalScore += bestWordScore
        matchedWords++
      }
    }

    if (matchedWords === 0) return 0
    const averageScore = totalScore / matchedWords
    const completenessScore = matchedWords / individualWords.length
    
    return averageScore * completenessScore
  }

  // Calculate similarity between two words (simple edit distance approximation)
  const calculateWordSimilarity = (word1: string, word2: string): number => {
    if (word1 === word2) return 1.0
    
    if (word1.includes(word2) || word2.includes(word1)) {
      const shorter = word1.length < word2.length ? word1 : word2
      const longer = word1.length >= word2.length ? word1 : word2
      return shorter.length / longer.length
    }
    
    const chars1 = new Set(word1.split(''))
    const chars2 = new Set(word2.split(''))
    const intersection = new Set([...chars1].filter(x => chars2.has(x)))
    const union = new Set([...chars1, ...chars2])
    
    return intersection.size / union.size
  }

  return (
    <div className="space-y-8">

      <Card>
        <CardHeader>
          <CardTitle>Company Profile</CardTitle>
          <CardDescription>{analysis.company_name}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold">Business Model</h4>
            <p className="text-muted-foreground text-sm">{analysis.business_model}</p>
          </div>
          <div>
            <h4 className="font-semibold">Products & Services</h4>
            <p className="text-muted-foreground text-sm">{analysis.products_services}</p>
          </div>
          <div>
            <h4 className="font-semibold">Target Audience</h4>
            <p className="text-muted-foreground text-sm">{analysis.target_audience}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-6 h-6 text-primary" /> Leadership
          </CardTitle>
          <CardDescription>Key executives and their professional background.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {(individuals || []).map((individual) => {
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
                    <div className="pt-4">
                      <Button asChild variant="outline" size="sm">
                        <a href={evidenceUrl} target="_blank" rel="noopener noreferrer">
                          <LinkIcon className="w-4 h-4 mr-2" />
                          View Source
                        </a>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
