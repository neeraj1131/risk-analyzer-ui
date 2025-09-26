export interface RiskData {
  risk_score: number
  risk_level: string
  gemini_risk_score: number
  risk_score_justification: string
  justifications: string[]
  mitigating_factors: string[]
  analysis: Analysis
  company_name: string
  individuals: Individual[]
  relevant_entities: RelevantEntity[]
  metadata: Metadata
  quality_assurance: QualityAssurance
  onboarding_assessment: OnboardingAssessment
}

export interface Analysis {
  company_name: string
  business_model: string
  products_services: string
  target_audience: string
  compliance_certifications: string[]
  legal_disputes_details: LegalDisputesDetails
  governance_concerns: string
  transparency_score: number
  transparency_level: string
  jurisdictional_risk_score: number
  risk_phrases: RiskPhrases
  sanctioned_targeting: any[]
  transparency_analysis: TransparencyAnalysis
  jurisdictional_analysis: JurisdictionalAnalysis
  governance_analysis: GovernanceAnalysis
  compliance_analysis: ComplianceAnalysis
  fraud_analysis: FraudAnalysis
  onboarding_checklist_analysis: OnboardingChecklistAnalysis
  specialized_analysis: SpecializedAnalysis
  insights: {}
  summary: Summary
  scoring_metadata: ScoringMetadata
  source_quality: SourceQuality
  evidence_strength: EvidenceStrength
  evidence_summary: EvidenceSummary
}

export interface LegalDisputesDetails {
  total_disputes: number
  ongoing_disputes: number
  settled_disputes: number
  has_regulatory_actions: boolean
  remediation_efforts: number
  legal_risk_score: number
  ongoing_cases: OngoingCase[]
  settled_cases: SettledCase[]
  regulatory_actions: any[]
  legal_victories: LegalVictory[]
  remediation_details: any[]
  summary: string
}

export interface OngoingCase {
  case_name: string
  plaintiff: string
  defendant: string
  dispute_type: string
  court_jurisdiction: string
  filing_date: string
  current_status: string
  allegations: string
  potential_impact: string
}

export interface SettledCase {
  case_name: string
  settlement_amount: string
  settlement_date: string
  allegations: string
  outcome: string
}

export interface LegalVictory {
  case_name: string
  outcome: string
  significance: string
}

export interface RiskPhrases {
  fraud_risk: any[]
  high_promise: any[]
  educational_content: string[]
}

export interface TransparencyAnalysis {
  transparency_score: number
  transparency_level: string
  found_indicators: string[]
  missing_indicators: string[]
  compliance_certifications: string[]
  educational_indicators_found: string[]
  educational_bonus: number
}

export interface JurisdictionalAnalysis {
  jurisdictional_risk_score: number
  sanctioned_regions: any[]
  operational_regions: string[]
  compliance_mentions: any[]
  has_critical_operations: boolean
  has_sanctioned_exposure: boolean
  risk_breakdown: {
    operational_sanctioned_regions: number
    compliance_sanctioned_mentions: number
    operational_risk_score: number
    compliance_risk_score: number
  }
}

export interface GovernanceAnalysis {
  concerns_identified: boolean
  governance_penalty: number
  governance_issues: any[]
}

export interface ComplianceAnalysis {
  certifications_found: boolean
  compliance_benefit: number
  certifications: any[]
}

export interface FraudAnalysis {
  fraud_risks: any[]
  fraud_score: number
  fraud_explanation: string
}

export interface OnboardingChecklistAnalysis {
  prohibited_industries: {
    prohibited_industries_detected: any[]
    industry_risk_score: number
    industry_details: {}
    false_positives_filtered: any[]
  }
  sanctions_exposure: {
    sanctions_risk_score: number
    exposure_types: any[]
    sanctioned_regions_found: any[]
    exposure_details: {}
  }
  licensing_requirements: {
    licensing_risk_score: number
    required_licenses: string[]
    licenses_found: any[]
    unlicensed_indicators: any[]
    business_type_detected: string[]
  }
}

export interface SpecializedAnalysis {
  specialized_analysis_timestamp: string
  licensing: {
    total_licenses: number
    us_state_coverage: number
    has_key_licenses: {
      fincen_msb: boolean
      bitlicense: boolean
      international: boolean
    }
    license_names: string[]
  }
  legal_status: LegalDisputesDetails
  risk_adjustments: {
    license_adjustment: number
    legal_adjustment: number
    total_adjustment: number
  }
}

export interface Summary {
  total_risk_phrases: number
  transparency_indicators_found: number
  executives_found: number
  executives_with_sources: number
  sanctioned_regions_found: number
  educational_content_found: number
  prohibited_industries_count: number
  false_positives_filtered: number
  sanctions_exposure_detected: number
  licensing_issues_detected: number
  fraud_indicators_found: number
  fraud_score_contribution: number
  has_fraud_risks: boolean
  governance_concerns_detected: boolean
  governance_penalty_applied: number
  governance_issues_count: number
  compliance_certifications_found: boolean
  compliance_benefit_applied: number
  certifications_count: number
  base_risk_score: number
  regulatory_score: number
  final_risk_score: number
  risk_level: string
  has_validation_warnings: boolean
  validation_warnings_count: number
  pages_analyzed: number
  pages_with_evidence: number
}

export interface ScoringMetadata {
  gemini_score: number
  enhanced_score: number
  final_score: number
  confidence: string
  data_quality: string
  aggregation_method: string
  validation_warnings: string[]
  specialized_adjustment: number
}

export interface SourceQuality {
  business_model_sources: number
  executive_sources: number
  compliance_sources: number
  governance_sources: number
  total_sources: number
}

export interface EvidenceStrength {
  high_confidence_factors: number
  medium_confidence_factors: number
  supported_mitigations: number
  evidence_coverage: number
}

export interface Individual {
  name: string
  title: string
  tenure: string
  previous_roles: string
  education: string
  expertise: string
}

export interface RelevantEntity {
  entity_name: string
  articles: Article[]
}

export interface Article {
  title: string
  url: string
  status: string
  snippet: string
  keywords: string[]
}

export interface Metadata {
  pages_crawled: number
  pages_analyzed: number
  analysis_date: string
  analysis_version: string
  components_analyzed: string[]
}

export interface QualityAssurance {
  data_completeness: {
    has_business_model: boolean
    has_products_services: boolean
    has_compliance_info: boolean
    has_executives: boolean
    has_transparency_data: boolean
    has_specialized_data: boolean
  }
  analysis_confidence: string
  data_quality_score: number
}

export interface OnboardingAssessment {
  prohibited_industries: {
    detected: any[]
    false_positives_filtered: any[]
    source_pages: {}
  }
  sanctions_exposure: {
    exposure_types: any[]
    regions_found: any[]
    source_pages: {}
  }
  licensing_status: {
    required_licenses: string[]
    licenses_verified: boolean
    licenses_found: string[]
    unlicensed_indicators: any[]
    business_types_detected: string[]
    total_licenses_count: number
    us_state_coverage: number
    has_key_licenses: {
      fincen_msb: boolean
      bitlicense: boolean
      international: boolean
    }
    license_types: string[]
  }
  legal_status: {
    total_disputes: number
    ongoing_disputes: number
    settled_disputes: number
    has_regulatory_actions: boolean
    remediation_efforts: number
    legal_risk_score: number
  }
  onboarding_risk_total: number
  onboarding_recommendation: string
  timeline_expectation: string
  required_documentation: any[]
  sales_talking_points: string[]
  specialized_licensing: {
    total_licenses: number
  }
  specialized_legal_status: {
    total_disputes: number
    ongoing_disputes: number
  }
}

export interface EvidenceSummary {
  total_pages_analyzed: number
  successful_chunks: number
  failed_chunks: number
  success_rate: string
  pages_with_executive_info: number
  pages_with_compliance_info: number
  pages_with_governance_concerns: number
  executive_sources: { [key: string]: string }
  compliance_sources: any[]
  governance_sources: string[]
}

export interface ApiResponse {
  job_id: string
  status: string
  progress: number
  stage: string
  estimated_completion?: string
  result?: RiskData
  error?: string | null
  created_at: string
  updated_at: string
  pages_crawled?: number
  current_phase?: string | null
  time_elapsed_minutes?: number
}

export interface AnalysisResult {
  id: string
  url: string
  timestamp: string
  status: "processing" | "completed" | "failed"
  progress: number
  data?: ApiResponse
  error?: string
}


export interface ApiRequest {
  id: string
  url: string
  timestamp: string
  abortController: AbortController
}
