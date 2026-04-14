// ─── Beneficiary Profile ────────────────────────────────────────────────────

export interface Medication {
  name: string
  dosage?: string
}

export interface BeneficiaryProfile {
  firstName: string
  lastName: string
  zipCode: string
  county: string
  state: string
  medications: Medication[]
  preferredDoctors: string[]
  healthConditions: string[]
  monthlyBudget: number
  coveragePreference: 'MA' | 'PDP' | 'MAPD' | 'Any'
  priorities: PlanPriority[]
}

export type PlanPriority =
  | 'low_cost'
  | 'broad_network'
  | 'drug_coverage'
  | 'dental_vision'
  | 'extra_benefits'
  | 'high_star_rating'

// ─── Medicare Plan Data ─────────────────────────────────────────────────────

export type PlanType = 'HMO' | 'PPO' | 'PFFS' | 'SNP' | 'PDP' | 'MAPD'

export interface PlanBenefits {
  primaryCareCopay: number | null        // $ per visit, null = not covered
  specialistCopay: number | null
  urgentCareCopay: number | null
  emergencyRoomCopay: number | null
  hospitalInpatient: string              // e.g. "$0 for days 1-5"
  outpatientSurgery: string
  mentalHealth: string
  prescriptionDrugCoverage: boolean
  dentalCoverage: boolean
  dentalDetails?: string
  visionCoverage: boolean
  visionDetails?: string
  hearingCoverage: boolean
  hearingDetails?: string
  telehealth: boolean
  fitnessProgram: boolean
  transportationBenefit: boolean
  overTheCounterAllowance: number        // annual $ (0 if not included)
  mealsBenefit: boolean
  worldwideEmergency: boolean
}

export interface FormularyDrug {
  name: string
  tier: number                           // 1 = preferred generic ... 5 = specialty
  tierLabel: string
  copay: string
  covered: boolean
  restrictions?: string
}

export interface MedicarePlan {
  planId: string
  contractId: string
  planName: string
  carrier: string
  planType: PlanType
  monthlyPremium: number
  annualDeductible: number
  outOfPocketMaximum: number
  partBPremiumReduction: number          // monthly savings vs standard Part B
  starRating: number                     // 1.0 – 5.0
  starRatingYear: number
  networkType: string                    // e.g. "Local PPO"
  serviceArea: string[]                  // counties/states
  benefits: PlanBenefits
  formulary: FormularyDrug[]
  carrierWebsite: string
  enrollmentPhone: string
  snpType?: 'D-SNP' | 'C-SNP' | 'I-SNP' // for SNPs
}

// ─── AI Recommendation ─────────────────────────────────────────────────────

export interface AIRecommendation {
  rank: 1 | 2 | 3
  plan: MedicarePlan
  matchScore: number                     // 0–100
  headline: string                       // one-line pitch
  keyStrengths: string[]
  potentialDrawbacks: string[]
  estimatedAnnualCost: number
  drugCoverageStatus: 'all_covered' | 'partial' | 'none_covered' | 'no_drugs'
  analysisNarrative: string              // detailed paragraph
}

export interface MatchResult {
  recommendations: AIRecommendation[]
  analysisTimestamp: string
  beneficiaryZip: string
  totalPlansAnalyzed: number
  modelUsed: string
  disclaimer: string
}

// ─── API Request/Response ───────────────────────────────────────────────────

export interface PlanSearchRequest {
  zipCode: string
  county?: string
  state?: string
  planType?: PlanType | 'Any'
  year?: number
}

export interface AIMatchRequest {
  profile: BeneficiaryProfile
  plans: MedicarePlan[]
}
