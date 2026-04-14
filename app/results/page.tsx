'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Shield, ArrowLeft, Star, CheckCircle2, XCircle, AlertTriangle,
  Pill, Phone, Globe, ChevronDown, ChevronUp, Brain, Loader2,
  TrendingUp, Award, DollarSign, Users, Heart, Zap, RefreshCw
} from 'lucide-react'
import type { MatchResult, AIRecommendation, BeneficiaryProfile, MedicarePlan } from '@/lib/types'

// ─── Star Rating Display ─────────────────────────────────────────────────────

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.floor(rating)
        const half   = !filled && i < rating
        return (
          <svg key={i} className={`w-3.5 h-3.5 ${filled || half ? 'text-amber-400' : 'text-gray-200'}`}
            fill={filled ? 'currentColor' : half ? 'url(#half)' : 'none'}
            stroke="currentColor" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="half">
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        )
      })}
      <span className="ml-1 text-xs font-semibold text-amber-600">{rating.toFixed(1)}</span>
    </div>
  )
}

// ─── Match Score Badge ────────────────────────────────────────────────────────

function MatchScore({ score }: { score: number }) {
  const color = score >= 85 ? 'text-green-700 bg-green-50 border-green-200'
              : score >= 70 ? 'text-blue-700 bg-blue-50 border-blue-200'
              :               'text-amber-700 bg-amber-50 border-amber-200'
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-bold ${color}`}>
      <Zap className="w-3.5 h-3.5" />
      {score}% Match
    </div>
  )
}

// ─── Drug Coverage Badge ──────────────────────────────────────────────────────

function DrugBadge({ status }: { status: AIRecommendation['drugCoverageStatus'] }) {
  const map = {
    all_covered:   { label: 'All Drugs Covered',   icon: CheckCircle2,   class: 'text-green-700 bg-green-50' },
    partial:       { label: 'Partial Coverage',     icon: AlertTriangle,  class: 'text-amber-700 bg-amber-50' },
    none_covered:  { label: 'Drugs Not Covered',    icon: XCircle,        class: 'text-red-700 bg-red-50' },
    no_drugs:      { label: 'No Meds on File',      icon: Pill,           class: 'text-gray-600 bg-gray-50' },
  }
  const { label, icon: Icon, class: cls } = map[status] ?? map.no_drugs
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${cls}`}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  )
}

// ─── Plan Type Badge ──────────────────────────────────────────────────────────

function PlanTypeBadge({ type }: { type: string }) {
  const colors: Record<string, string> = {
    HMO:  'bg-blue-100 text-blue-700',
    PPO:  'bg-purple-100 text-purple-700',
    PFFS: 'bg-orange-100 text-orange-700',
    SNP:  'bg-pink-100 text-pink-700',
    PDP:  'bg-teal-100 text-teal-700',
    MAPD: 'bg-indigo-100 text-indigo-700',
  }
  return (
    <span className={`badge ${colors[type] ?? 'bg-gray-100 text-gray-700'}`}>{type}</span>
  )
}

// ─── Benefit Row ──────────────────────────────────────────────────────────────

function BenefitRow({ label, value, positive }: { label: string; value: string; positive?: boolean }) {
  return (
    <div className="flex items-start justify-between py-2 border-b border-gray-50 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className={`text-sm font-medium text-right max-w-[55%] ${positive === true ? 'text-green-700' : positive === false ? 'text-red-600' : 'text-gray-900'}`}>
        {value}
      </span>
    </div>
  )
}

// ─── Rank 1 Crown Icon ────────────────────────────────────────────────────────

function RankBadge({ rank }: { rank: 1 | 2 | 3 }) {
  const map = {
    1: { label: '#1 Best Match', class: 'bg-gradient-to-r from-amber-400 to-yellow-300 text-amber-900' },
    2: { label: '#2 Runner-Up',  class: 'bg-gradient-to-r from-gray-300 to-gray-200 text-gray-700' },
    3: { label: '#3 Pick',       class: 'bg-gradient-to-r from-orange-300 to-amber-200 text-orange-800' },
  }
  const { label, class: cls } = map[rank]
  return (
    <span className={`badge text-xs font-bold px-3 py-1 shadow-sm ${cls}`}>
      {label}
    </span>
  )
}

// ─── Plan Card ────────────────────────────────────────────────────────────────

function PlanCard({ rec }: { rec: AIRecommendation }) {
  const [expanded, setExpanded] = useState(rec.rank === 1)
  const plan = rec.plan
  const b = plan.benefits

  return (
    <div className={`relative card transition-all duration-200 hover:shadow-md ${rec.rank === 1 ? 'plan-rank-1' : ''}`}>
      {/* Header */}
      <div className={`p-5 sm:p-6 ${rec.rank === 1 ? 'bg-gradient-to-r from-brand-50 to-blue-50' : 'bg-white'}`}>
        <div className="flex flex-wrap items-start gap-3 justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <RankBadge rank={rec.rank} />
              <MatchScore score={rec.matchScore} />
              <DrugBadge status={rec.drugCoverageStatus} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight">{plan.planName}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{plan.carrier}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-3xl font-extrabold text-brand-700">
              ${plan.monthlyPremium}<span className="text-base font-semibold text-gray-400">/mo</span>
            </p>
            {plan.partBPremiumReduction > 0 && (
              <p className="text-xs text-green-600 font-semibold">
                + ${plan.partBPremiumReduction}/mo Part B reduction
              </p>
            )}
          </div>
        </div>

        {/* Key metrics row */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Star Rating',  value: <StarRating rating={plan.starRating} /> },
            { label: 'Plan Type',    value: <div className="flex gap-1"><PlanTypeBadge type={plan.planType} /></div> },
            { label: 'Annual OOPM', value: `$${plan.outOfPocketMaximum.toLocaleString()}` },
            { label: 'Est. Annual', value: `$${rec.estimatedAnnualCost.toLocaleString()}` },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white rounded-xl p-2.5 border border-gray-100">
              <p className="text-xs text-gray-400 mb-1">{label}</p>
              <div className="font-semibold text-gray-900 text-sm">{value}</div>
            </div>
          ))}
        </div>

        {/* AI Headline */}
        <div className="mt-4 p-3 bg-white rounded-xl border border-brand-100">
          <div className="flex items-center gap-2 mb-1">
            <Brain className="w-3.5 h-3.5 text-brand-600" />
            <span className="text-xs font-semibold text-brand-600">AI Analysis</span>
          </div>
          <p className="text-sm text-gray-700 italic">&ldquo;{rec.headline}&rdquo;</p>
        </div>
      </div>

      {/* Strengths & Drawbacks */}
      <div className="px-5 sm:px-6 pb-4">
        <div className="grid sm:grid-cols-2 gap-4 mt-1">
          <div>
            <p className="text-xs font-semibold text-green-700 mb-2 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Key Strengths
            </p>
            <ul className="space-y-1">
              {rec.keyStrengths.map((s, i) => (
                <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                  <span className="text-green-500 mt-0.5">✓</span> {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-amber-700 mb-2 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Consider
            </p>
            <ul className="space-y-1">
              {rec.potentialDrawbacks.map((d, i) => (
                <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                  <span className="text-amber-500 mt-0.5">!</span> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Expandable details */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 sm:px-6 py-3 bg-gray-50 hover:bg-gray-100 transition-colors border-t border-gray-100 text-sm font-medium text-gray-600"
      >
        {expanded ? 'Hide Plan Details' : 'Show Full Benefits & Details'}
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {expanded && (
        <div className="px-5 sm:px-6 pb-6 border-t border-gray-100">
          {/* AI Narrative */}
          <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-4 h-4 text-brand-600" />
              <span className="text-xs font-bold text-brand-700 uppercase tracking-wide">Detailed AI Analysis</span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{rec.analysisNarrative}</p>
          </div>

          {/* Benefits grid */}
          <div className="mt-4 grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Medical Benefits</p>
              <BenefitRow label="Primary Care Copay" value={b.primaryCareCopay !== null ? '$' + b.primaryCareCopay : 'N/A'} />
              <BenefitRow label="Specialist Copay"   value={b.specialistCopay !== null ? '$' + b.specialistCopay : 'N/A'} />
              <BenefitRow label="Urgent Care Copay"  value={b.urgentCareCopay !== null ? '$' + b.urgentCareCopay : 'N/A'} />
              <BenefitRow label="ER Copay"           value={b.emergencyRoomCopay !== null ? '$' + b.emergencyRoomCopay : 'N/A'} />
              <BenefitRow label="Hospital Inpatient" value={b.hospitalInpatient} />
              <BenefitRow label="Mental Health"      value={b.mentalHealth} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Extra Benefits</p>
              <BenefitRow label="Dental" value={b.dentalCoverage ? (b.dentalDetails ?? 'Included') : 'Not Covered'} positive={b.dentalCoverage} />
              <BenefitRow label="Vision" value={b.visionCoverage ? (b.visionDetails ?? 'Included') : 'Not Covered'} positive={b.visionCoverage} />
              <BenefitRow label="Hearing" value={b.hearingCoverage ? (b.hearingDetails ?? 'Included') : 'Not Covered'} positive={b.hearingCoverage} />
              <BenefitRow label="OTC Allowance" value={b.overTheCounterAllowance > 0 ? '$' + b.overTheCounterAllowance + '/yr' : 'Not Included'} positive={b.overTheCounterAllowance > 0} />
              <BenefitRow label="Transportation" value={b.transportationBenefit ? 'Included' : 'Not Included'} positive={b.transportationBenefit} />
              <BenefitRow label="Fitness Program" value={b.fitnessProgram ? 'Included' : 'Not Included'} positive={b.fitnessProgram} />
            </div>
          </div>

          {/* Formulary */}
          {plan.formulary.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Your Drug Coverage</p>
              <div className="space-y-2">
                {plan.formulary.map(drug => (
                  <div key={drug.name} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      {drug.covered
                        ? <CheckCircle2 className="w-4 h-4 text-green-500" />
                        : <XCircle className="w-4 h-4 text-red-500" />
                      }
                      <span className="text-sm font-medium text-gray-900">{drug.name}</span>
                    </div>
                    <div className="text-right">
                      <span className={`badge text-xs ${drug.tier <= 2 ? 'bg-green-50 text-green-700' : drug.tier <= 3 ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'}`}>
                        Tier {drug.tier} — {drug.tierLabel}
                      </span>
                      <p className="text-xs text-gray-500 mt-0.5">{drug.copay}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact */}
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={`tel:${plan.enrollmentPhone}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-colors">
              <Phone className="w-4 h-4" />
              {plan.enrollmentPhone}
            </a>
            {plan.carrierWebsite && (
              <a href={plan.carrierWebsite} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
                <Globe className="w-4 h-4" />
                Visit Website
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Loading State ────────────────────────────────────────────────────────────

function LoadingState() {
  const steps = [
    'Locating plans in your area…',
    'Cross-referencing formulary data…',
    'Analyzing network coverage…',
    'Running AI match scoring…',
    'Generating your recommendations…',
  ]
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(s => Math.min(s + 1, steps.length - 1))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-20 h-20 rounded-2xl bg-brand-600 flex items-center justify-center mb-6 shadow-lg">
        <Brain className="w-10 h-10 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Analyzing Your Plans</h2>
      <p className="text-gray-500 mb-8">Claude AI is reviewing {8}+ Medicare plans…</p>
      <div className="w-72 space-y-3">
        {steps.map((step, i) => (
          <div key={i} className={`flex items-center gap-3 transition-all duration-300 ${i <= currentStep ? 'opacity-100' : 'opacity-20'}`}>
            {i < currentStep
              ? <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
              : i === currentStep
                ? <Loader2 className="w-4 h-4 text-brand-500 animate-spin flex-shrink-0" />
                : <div className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
            }
            <span className="text-sm text-gray-600 text-left">{step}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Error State ──────────────────────────────────────────────────────────────

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <XCircle className="w-16 h-16 text-red-400 mb-4" />
      <h2 className="text-xl font-bold text-gray-900 mb-2">Analysis Failed</h2>
      <p className="text-gray-500 mb-6 max-w-sm">{message}</p>
      <button onClick={onRetry} className="btn-primary">
        <RefreshCw className="w-4 h-4" />
        Try Again
      </button>
      <Link href="/search" className="mt-3 text-sm text-brand-600 hover:underline">
        ← Update My Profile
      </Link>
    </div>
  )
}

// ─── Summary Stats ────────────────────────────────────────────────────────────

function SummaryBar({ result, profile }: { result: MatchResult; profile: BeneficiaryProfile }) {
  return (
    <div className="card p-4 sm:p-5 bg-brand-600 text-white mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-blue-100 text-sm">Analysis for</p>
          <p className="font-bold text-lg">{profile.firstName} {profile.lastName} — {profile.zipCode}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="text-center">
            <p className="font-bold text-2xl">{result.totalPlansAnalyzed}</p>
            <p className="text-blue-100 text-xs">Plans Analyzed</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-2xl">{profile.medications.length}</p>
            <p className="text-blue-100 text-xs">Medications</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-2xl">{result.recommendations.length}</p>
            <p className="text-blue-100 text-xs">Recommendations</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-blue-200">
          <Brain className="w-4 h-4" />
          Powered by Claude Opus
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ResultsPage() {
  const [result, setResult] = useState<MatchResult | null>(null)
  const [profile, setProfile] = useState<BeneficiaryProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const runAnalysis = async () => {
    setLoading(true)
    setError(null)

    try {
      // Load profile from session storage
      const stored = sessionStorage.getItem('naaman_profile')
      if (!stored) {
        setError('No profile found. Please complete the intake form first.')
        setLoading(false)
        return
      }
      const prof: BeneficiaryProfile = JSON.parse(stored)
      setProfile(prof)

      // 1. Fetch plans from CMS
      const plansRes = await fetch('/api/plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          zipCode: prof.zipCode,
          county: prof.county,
          state: prof.state,
          planType: prof.coveragePreference,
          year: 2025,
          medications: prof.medications,
        }),
      })
      if (!plansRes.ok) {
        const err = await plansRes.json()
        throw new Error(err.error ?? 'Failed to fetch plans')
      }
      const plansData = await plansRes.json()

      // 2. Run AI matching
      const matchRes = await fetch('/api/ai-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: prof, plans: plansData.plans }),
      })
      if (!matchRes.ok) {
        const err = await matchRes.json()
        throw new Error(err.error ?? 'AI analysis failed')
      }
      const matchData: MatchResult = await matchRes.json()
      setResult(matchData)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    runAnalysis()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link href="/search" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Edit Profile</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">Naaman <span className="text-brand-600">Insights</span></span>
          </div>
          <button onClick={runAnalysis} disabled={loading} className="btn-ghost text-sm">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {loading && <LoadingState />}

        {!loading && error && (
          <ErrorState message={error} onRetry={runAnalysis} />
        )}

        {!loading && !error && result && profile && (
          <>
            <SummaryBar result={result} profile={profile} />

            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Your Top 3 Medicare Plan Recommendations
              </h1>
              <p className="text-gray-500 mt-1">
                Ranked by AI match score based on your medications, health conditions, and priorities.
              </p>
            </div>

            <div className="space-y-5">
              {result.recommendations.map(rec => (
                <PlanCard key={rec.plan.planId} rec={rec} />
              ))}
            </div>

            {/* Disclaimer */}
            <div className="mt-8 p-4 bg-amber-50 rounded-xl border border-amber-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-amber-800">Important Disclaimer</p>
                  <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                    {result.disclaimer} Plan availability, premiums, and benefits change annually.
                    Formulary data is based on publicly available CMS information and may not reflect
                    real-time coverage. Always verify coverage details directly with the carrier and
                    consult a licensed Medicare insurance agent before enrolling.
                  </p>
                </div>
              </div>
            </div>

            {/* Next steps */}
            <div className="mt-6 card p-5 bg-brand-50 border-brand-100">
              <h3 className="font-bold text-brand-900 mb-3">Next Steps</h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { icon: Phone, label: 'Call the Carrier', desc: 'Call the enrollment number to verify your doctors and drugs are covered.' },
                  { icon: Globe, label: 'Visit medicare.gov', desc: 'Use the official Medicare Plan Finder to confirm plan availability in your ZIP code.' },
                  { icon: Users, label: 'Contact a Broker', desc: 'Work with a licensed Medicare insurance agent — it is free and unbiased.' },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="bg-white p-4 rounded-xl border border-brand-100">
                    <Icon className="w-5 h-5 text-brand-600 mb-2" />
                    <p className="text-sm font-semibold text-gray-900 mb-1">{label}</p>
                    <p className="text-xs text-gray-500">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 text-center">
              <Link href="/search" className="btn-secondary text-sm">
                <ArrowLeft className="w-4 h-4" />
                Update My Profile & Re-run Analysis
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
