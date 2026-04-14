import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import type { AIMatchRequest, AIRecommendation, MedicarePlan, MatchResult } from '@/lib/types'

export const runtime = 'nodejs'
export const maxDuration = 60

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

// ─── Helpers ─────────────────────────────────────────────────────────────────

function buildPlanSummary(plan: MedicarePlan): string {
  const b = plan.benefits
  const drugs = plan.formulary.length > 0
    ? plan.formulary.map(d => `${d.name}: Tier ${d.tier} (${d.copay}), Covered: ${d.covered}`).join('; ')
    : 'Formulary data pending'

  return `
PLAN: ${plan.planName} [${plan.planId}]
Carrier: ${plan.carrier} | Type: ${plan.planType} | Network: ${plan.networkType}
Monthly Premium: $${plan.monthlyPremium} | Annual Deductible: $${plan.annualDeductible}
OOPM: $${plan.outOfPocketMaximum} | Part B Reduction: $${plan.partBPremiumReduction}/mo
CMS Star Rating: ${plan.starRating} / 5.0 (${plan.starRatingYear})
PCP Copay: ${b.primaryCareCopay !== null ? '$' + b.primaryCareCopay : 'N/A'} | Specialist: ${b.specialistCopay !== null ? '$' + b.specialistCopay : 'N/A'}
ER Copay: ${b.emergencyRoomCopay !== null ? '$' + b.emergencyRoomCopay : 'N/A'}
Hospital: ${b.hospitalInpatient}
Drug Coverage: ${b.prescriptionDrugCoverage ? 'YES' : 'NO'} | Dental: ${b.dentalCoverage ? 'YES (' + (b.dentalDetails ?? '') + ')' : 'NO'}
Vision: ${b.visionCoverage ? 'YES (' + (b.visionDetails ?? '') + ')' : 'NO'} | Hearing: ${b.hearingCoverage ? 'YES (' + (b.hearingDetails ?? '') + ')' : 'NO'}
OTC Allowance: $${b.overTheCounterAllowance}/yr | Transportation: ${b.transportationBenefit ? 'YES' : 'NO'} | Meals: ${b.mealsBenefit ? 'YES' : 'NO'}
Fitness: ${b.fitnessProgram ? 'YES' : 'NO'} | Telehealth: ${b.telehealth ? 'YES' : 'NO'}
Formulary: ${drugs}
Phone: ${plan.enrollmentPhone}`.trim()
}

function buildProfileSummary(profile: AIMatchRequest['profile']): string {
  return `
BENEFICIARY PROFILE:
Name: ${profile.firstName} ${profile.lastName}
ZIP: ${profile.zipCode} | County: ${profile.county} | State: ${profile.state}
Coverage Preference: ${profile.coveragePreference}
Monthly Budget: ${profile.monthlyBudget === 0 ? 'No limit' : '$' + profile.monthlyBudget}
Medications: ${profile.medications.length === 0 ? 'None' : profile.medications.map(m => m.name + (m.dosage ? ' ' + m.dosage : '')).join(', ')}
Health Conditions: ${profile.healthConditions.length === 0 ? 'None specified' : profile.healthConditions.join(', ')}
Preferred Doctors: ${profile.preferredDoctors.length === 0 ? 'None specified' : profile.preferredDoctors.join(', ')}
Top Priorities: ${profile.priorities.length === 0 ? 'Not specified' : profile.priorities.join(', ')}`.trim()
}

// ─── System Prompt ────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are an expert Medicare insurance benefits analyst at Naaman Insights, a health insurance brokerage specializing in Medicare plan matching for beneficiaries.

Your task is to analyze a beneficiary's profile and a list of available Medicare plans, then produce the TOP 3 personalized plan recommendations ranked by how well each plan meets the individual's specific needs.

CRITICAL INSTRUCTION: Your ENTIRE response must be a single raw JSON object. Do NOT include any text before or after it. Do NOT use markdown code fences. Start your response with { and end with }. The JSON must conform exactly to this schema:

{
  "recommendations": [
    {
      "rank": 1,
      "planId": "string",
      "matchScore": 85,
      "headline": "One-sentence pitch for this plan",
      "keyStrengths": ["strength 1", "strength 2", "strength 3"],
      "potentialDrawbacks": ["drawback 1", "drawback 2"],
      "estimatedAnnualCost": 1200,
      "drugCoverageStatus": "all_covered",
      "analysisNarrative": "2–3 sentence detailed explanation tailored to this beneficiary"
    }
  ],
  "totalPlansAnalyzed": 8,
  "disclaimer": "This analysis is for educational purposes only and is not medical or legal advice."
}

MATCHING CRITERIA — weight these factors:
1. FORMULARY: Are all beneficiary medications covered? At what tier? Uncovered medications are a severe negative.
2. COST: Monthly premium + likely copays vs. beneficiary's stated budget. Lower OOPM is significant for high utilizers.
3. STAR RATING: Prefer 4+ star plans. 5-star plans get a bonus.
4. NETWORK: PPO preferred if beneficiary has preferred doctors (flexibility). HMO only if beneficiary is OK with network restrictions.
5. EXTRA BENEFITS: Match dental/vision/hearing/OTC priorities stated by beneficiary.
6. PLAN TYPE: Honor coverage preference (MA vs PDP vs MAPD vs Any).
7. HEALTH CONDITIONS: D-SNP plans should be ranked higher for dual-eligible conditions; C-SNP for chronic conditions.

drugCoverageStatus values:
- "all_covered": All listed medications are in formulary
- "partial": Some medications covered, some not
- "none_covered": None of the medications are covered
- "no_drugs": Beneficiary has no medications

estimatedAnnualCost = (monthly premium × 12) + estimated annual copay burden based on conditions and utilization pattern.

matchScore: 0–100 integer. A plan that covers all drugs, matches budget, has 4+ stars, and meets stated priorities should score 85–95.`

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: AIMatchRequest = await req.json()
    const { profile, plans } = body

    if (!profile || !plans || plans.length === 0) {
      return NextResponse.json({ error: 'Missing profile or plans' }, { status: 400 })
    }

    const profileSummary = buildProfileSummary(profile)
    const plansSummary = plans.map(buildPlanSummary).join('\n\n---\n\n')

    const userMessage = `${profileSummary}

AVAILABLE PLANS (${plans.length} total):

${plansSummary}

Please analyze all ${plans.length} plans and return your top 3 recommendations as JSON.`

    // Call Claude Opus 4.6 for plan matching
    const response = await anthropic.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 8192,
      system: SYSTEM_PROMPT,
      messages: [
        { role: 'user', content: userMessage }
      ],
    })

    // Extract the JSON response from text blocks
    const textBlock = response.content.find(b => b.type === 'text')
    if (!textBlock || textBlock.type !== 'text') {
      throw new Error('No text response from Claude')
    }

    let aiResult: {
      recommendations: Array<{
        rank: number
        planId: string
        matchScore: number
        headline: string
        keyStrengths: string[]
        potentialDrawbacks: string[]
        estimatedAnnualCost: number
        drugCoverageStatus: string
        analysisNarrative: string
      }>
      totalPlansAnalyzed: number
      disclaimer: string
    }

    try {
      // Robustly extract JSON — find the outermost { ... } block
      // This handles cases where Claude adds prose before/after, or wraps in ```json
      const text = textBlock.text
      const firstBrace = text.indexOf('{')
      const lastBrace  = text.lastIndexOf('}')
      if (firstBrace === -1 || lastBrace === -1) {
        console.error('[ai-match] Raw Claude text:', text)
        throw new Error('No JSON object found in Claude response')
      }
      const raw = text.slice(firstBrace, lastBrace + 1)
      aiResult = JSON.parse(raw)
    } catch (parseErr) {
      console.error('[ai-match] Parse error:', parseErr)
      console.error('[ai-match] Raw text:', textBlock.text.slice(0, 500))
      throw new Error('Failed to parse Claude response as JSON')
    }

    // Map planId back to full plan objects
    const planMap = new Map(plans.map(p => [p.planId, p]))

    const recommendations: AIRecommendation[] = aiResult.recommendations.map(r => {
      const plan = planMap.get(r.planId)
      if (!plan) {
        // Fallback: use plan by index if planId doesn't match (shouldn't happen but be safe)
        const fallback = plans[r.rank - 1]
        return buildRecommendation(r, fallback)
      }
      return buildRecommendation(r, plan)
    }).filter((r): r is AIRecommendation => r !== null)

    const result: MatchResult = {
      recommendations,
      analysisTimestamp: new Date().toISOString(),
      beneficiaryZip: profile.zipCode,
      totalPlansAnalyzed: aiResult.totalPlansAnalyzed ?? plans.length,
      modelUsed: 'claude-opus-4-6',
      disclaimer: aiResult.disclaimer ?? 'This analysis is for educational purposes only.',
    }

    return NextResponse.json(result)
  } catch (err) {
    console.error('[/api/ai-match] error:', err)
    const message = err instanceof Error ? err.message : 'AI analysis failed'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

function buildRecommendation(
  r: {
    rank: number
    planId: string
    matchScore: number
    headline: string
    keyStrengths: string[]
    potentialDrawbacks: string[]
    estimatedAnnualCost: number
    drugCoverageStatus: string
    analysisNarrative: string
  },
  plan: MedicarePlan
): AIRecommendation {
  return {
    rank: r.rank as 1 | 2 | 3,
    plan,
    matchScore: Math.min(100, Math.max(0, r.matchScore)),
    headline: r.headline,
    keyStrengths: r.keyStrengths ?? [],
    potentialDrawbacks: r.potentialDrawbacks ?? [],
    estimatedAnnualCost: r.estimatedAnnualCost ?? 0,
    drugCoverageStatus: r.drugCoverageStatus as AIRecommendation['drugCoverageStatus'],
    analysisNarrative: r.analysisNarrative,
  }
}
