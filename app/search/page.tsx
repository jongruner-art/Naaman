'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  Shield, ArrowLeft, ArrowRight, Plus, X, ChevronDown,
  MapPin, Pill, Activity, Heart, DollarSign, CheckCircle2,
  AlertCircle, Loader2
} from 'lucide-react'
import type { BeneficiaryProfile, Medication, PlanPriority } from '@/lib/types'

// ─── Step configuration ────────────────────────────────────────────────────

const STEPS = [
  { id: 1, label: 'Location',    icon: MapPin },
  { id: 2, label: 'Medications', icon: Pill },
  { id: 3, label: 'Health',      icon: Activity },
  { id: 4, label: 'Preferences', icon: Heart },
]

const PRIORITY_OPTIONS: { value: PlanPriority; label: string; description: string }[] = [
  { value: 'low_cost',        label: 'Lowest Cost',        description: 'Minimize premiums and copays' },
  { value: 'broad_network',   label: 'Broad Network',      description: 'Keep my doctors and specialists' },
  { value: 'drug_coverage',   label: 'Drug Coverage',      description: 'All my medications covered' },
  { value: 'dental_vision',   label: 'Dental & Vision',    description: 'Strong dental and vision benefits' },
  { value: 'extra_benefits',  label: 'Extra Benefits',     description: 'OTC, transportation, meals' },
  { value: 'high_star_rating', label: 'High Star Rating',  description: 'Top-rated CMS quality plans' },
]

const COMMON_CONDITIONS = [
  'Diabetes', 'Heart Disease', 'Hypertension', 'COPD', 'Asthma',
  'Cancer', 'Arthritis', 'Osteoporosis', 'Depression / Anxiety',
  'Kidney Disease', 'Stroke', 'Obesity', 'Dementia', 'Sleep Apnea'
]

const COMMON_MEDS = [
  'Metformin', 'Lisinopril', 'Atorvastatin', 'Eliquis', 'Amlodipine',
  'Metoprolol', 'Jardiance', 'Ozempic', 'Levothyroxine', 'Omeprazole',
  'Xarelto', 'Trulicity', 'Gabapentin', 'Sertraline', 'Losartan',
]

// ─── Helper components ─────────────────────────────────────────────────────

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEPS.map((step, i) => {
        const done = current > step.id
        const active = current === step.id
        return (
          <div key={step.id} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200
              ${active  ? 'bg-brand-600 text-white' :
                done    ? 'bg-green-100 text-green-700' :
                          'bg-gray-100 text-gray-400'}`}
            >
              {done
                ? <CheckCircle2 className="w-3.5 h-3.5" />
                : <step.icon className="w-3.5 h-3.5" />
              }
              <span className="hidden sm:inline">{step.label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-6 h-px ${done ? 'bg-green-400' : 'bg-gray-200'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      {subtitle && <p className="text-gray-500 mt-1">{subtitle}</p>}
    </div>
  )
}

function QuickAdd({ options, onAdd }: { options: string[]; onAdd: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {options.map(o => (
        <button
          key={o}
          type="button"
          onClick={() => onAdd(o)}
          className="px-3 py-1.5 rounded-full border border-gray-200 bg-gray-50 text-gray-600 text-xs font-medium hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700 transition-all duration-150"
        >
          + {o}
        </button>
      ))}
    </div>
  )
}

// ─── Main Form ─────────────────────────────────────────────────────────────

const DEFAULT_PROFILE: BeneficiaryProfile = {
  firstName: '',
  lastName: '',
  zipCode: '',
  county: '',
  state: '',
  medications: [],
  preferredDoctors: [],
  healthConditions: [],
  monthlyBudget: 0,
  coveragePreference: 'Any',
  priorities: [],
}

export default function SearchPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [profile, setProfile] = useState<BeneficiaryProfile>(DEFAULT_PROFILE)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  // Med entry
  const [medInput, setMedInput] = useState('')
  const [medDosage, setMedDosage] = useState('')

  // Doctor entry
  const [doctorInput, setDoctorInput] = useState('')

  // ── Field helpers ────────────────────────────────────────────────────────

  const set = <K extends keyof BeneficiaryProfile>(key: K, value: BeneficiaryProfile[K]) => {
    setProfile(p => ({ ...p, [key]: value }))
    setErrors(e => ({ ...e, [key]: '' }))
  }

  const addMedication = (name: string, dosage = '') => {
    if (!name.trim()) return
    if (profile.medications.some(m => m.name.toLowerCase() === name.toLowerCase())) return
    set('medications', [...profile.medications, { name: name.trim(), dosage: dosage.trim() }])
    setMedInput('')
    setMedDosage('')
  }

  const removeMedication = (name: string) => {
    set('medications', profile.medications.filter(m => m.name !== name))
  }

  const addDoctor = (name: string) => {
    if (!name.trim()) return
    if (profile.preferredDoctors.includes(name)) return
    set('preferredDoctors', [...profile.preferredDoctors, name.trim()])
    setDoctorInput('')
  }

  const toggleCondition = (c: string) => {
    const list = profile.healthConditions
    set('healthConditions', list.includes(c) ? list.filter(x => x !== c) : [...list, c])
  }

  const togglePriority = (p: PlanPriority) => {
    const list = profile.priorities
    set('priorities', list.includes(p) ? list.filter(x => x !== p) : [...list, p])
  }

  // ── Validation ───────────────────────────────────────────────────────────

  const validate = (s: number): boolean => {
    const e: Record<string, string> = {}
    if (s === 1) {
      if (!profile.firstName.trim()) e.firstName = 'First name is required'
      if (!profile.lastName.trim())  e.lastName  = 'Last name is required'
      if (!/^\d{5}$/.test(profile.zipCode)) e.zipCode = 'Enter a valid 5-digit ZIP code'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (!validate(step)) return
    setStep(s => Math.min(s + 1, 4))
  }

  const back = () => setStep(s => Math.max(s - 1, 1))

  // ── Submit ───────────────────────────────────────────────────────────────

  const handleSubmit = async () => {
    setLoading(true)
    try {
      // Store profile in sessionStorage and navigate to results
      sessionStorage.setItem('naaman_profile', JSON.stringify(profile))
      router.push('/results')
    } catch {
      setLoading(false)
    }
  }

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">Naaman <span className="text-brand-600">Insights</span></span>
          </div>
          <div className="w-24" />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <StepIndicator current={step} total={4} />

        <div className="card p-6 sm:p-8">

          {/* ── Step 1: Location ────────────────────────────────────────── */}
          {step === 1 && (
            <div>
              <SectionTitle
                title="Tell Us About Yourself"
                subtitle="Your location helps us find plans available in your area."
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">First Name</label>
                  <input
                    className="form-input"
                    placeholder="Jane"
                    value={profile.firstName}
                    onChange={e => set('firstName', e.target.value)}
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="form-label">Last Name</label>
                  <input
                    className="form-input"
                    placeholder="Doe"
                    value={profile.lastName}
                    onChange={e => set('lastName', e.target.value)}
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div className="mt-4">
                <label className="form-label">ZIP Code</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    className="form-input pl-10"
                    placeholder="e.g. 90210"
                    value={profile.zipCode}
                    maxLength={5}
                    onChange={e => set('zipCode', e.target.value.replace(/\D/g, ''))}
                  />
                </div>
                {errors.zipCode && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.zipCode}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label className="form-label">Coverage Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1">
                  {(['Any', 'MA', 'MAPD', 'PDP'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => set('coveragePreference', type)}
                      className={`py-2.5 rounded-xl text-sm font-semibold border transition-all duration-150
                        ${profile.coveragePreference === type
                          ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-brand-300 hover:text-brand-700'
                        }`}
                    >
                      {type === 'Any' ? 'All Plans' : type}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  MA = Medicare Advantage · MAPD = MA + Drug · PDP = Drug Only
                </p>
              </div>
            </div>
          )}

          {/* ── Step 2: Medications ──────────────────────────────────────── */}
          {step === 2 && (
            <div>
              <SectionTitle
                title="Your Medications"
                subtitle="We'll check formulary coverage and tier costs for each plan."
              />

              {/* Add medication */}
              <div className="flex gap-2">
                <div className="flex-1">
                  <input
                    className="form-input"
                    placeholder="Drug name (e.g. Metformin)"
                    value={medInput}
                    onChange={e => setMedInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addMedication(medInput, medDosage)}
                  />
                </div>
                <div className="w-36 hidden sm:block">
                  <input
                    className="form-input"
                    placeholder="Dosage (opt.)"
                    value={medDosage}
                    onChange={e => setMedDosage(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addMedication(medInput, medDosage)}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => addMedication(medInput, medDosage)}
                  className="btn-primary py-3 px-4"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <QuickAdd options={COMMON_MEDS} onAdd={n => addMedication(n)} />

              {/* Medication list */}
              {profile.medications.length > 0 && (
                <div className="mt-4 space-y-2">
                  {profile.medications.map(med => (
                    <div key={med.name} className="flex items-center justify-between p-3 bg-brand-50 rounded-xl border border-brand-100">
                      <div className="flex items-center gap-2">
                        <Pill className="w-4 h-4 text-brand-600" />
                        <span className="font-medium text-gray-900 text-sm">{med.name}</span>
                        {med.dosage && <span className="text-gray-400 text-xs">{med.dosage}</span>}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeMedication(med.name)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {profile.medications.length === 0 && (
                <p className="text-gray-400 text-sm text-center py-6">
                  No medications added. Add some above or click &quot;Next&quot; to skip.
                </p>
              )}
            </div>
          )}

          {/* ── Step 3: Health ───────────────────────────────────────────── */}
          {step === 3 && (
            <div>
              <SectionTitle
                title="Health Conditions & Doctors"
                subtitle="This helps us match SNP plans and verify your providers are in-network."
              />

              <p className="form-label">Health Conditions <span className="font-normal text-gray-400">(select all that apply)</span></p>
              <div className="flex flex-wrap gap-2 mt-2">
                {COMMON_CONDITIONS.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleCondition(c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150
                      ${profile.healthConditions.includes(c)
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-brand-300'
                      }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <label className="form-label">Preferred Doctors / Specialists</label>
                <div className="flex gap-2">
                  <input
                    className="form-input flex-1"
                    placeholder="Dr. Smith / Dr. Johnson Cardiology"
                    value={doctorInput}
                    onChange={e => setDoctorInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addDoctor(doctorInput)}
                  />
                  <button
                    type="button"
                    onClick={() => addDoctor(doctorInput)}
                    className="btn-primary py-3 px-4"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {profile.preferredDoctors.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {profile.preferredDoctors.map(doc => (
                      <span key={doc} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 rounded-full text-xs text-gray-700 font-medium">
                        {doc}
                        <button type="button" onClick={() => set('preferredDoctors', profile.preferredDoctors.filter(d => d !== doc))}>
                          <X className="w-3 h-3 text-gray-400 hover:text-red-500" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Step 4: Preferences ──────────────────────────────────────── */}
          {step === 4 && (
            <div>
              <SectionTitle
                title="Coverage Priorities & Budget"
                subtitle="Tell us what matters most to get the best-matched recommendations."
              />

              <p className="form-label">What are your top priorities? <span className="font-normal text-gray-400">(select up to 3)</span></p>
              <div className="grid sm:grid-cols-2 gap-3 mt-2">
                {PRIORITY_OPTIONS.map(opt => {
                  const selected = profile.priorities.includes(opt.value)
                  const maxed = profile.priorities.length >= 3 && !selected
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={maxed}
                      onClick={() => togglePriority(opt.value)}
                      className={`text-left p-4 rounded-xl border-2 transition-all duration-150
                        ${selected
                          ? 'border-brand-500 bg-brand-50'
                          : maxed
                            ? 'border-gray-100 bg-gray-50 opacity-40 cursor-not-allowed'
                            : 'border-gray-200 bg-white hover:border-brand-300'
                        }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0
                          ${selected ? 'bg-brand-600 border-brand-600' : 'border-gray-300'}`}>
                          {selected && <CheckCircle2 className="w-3 h-3 text-white" />}
                        </div>
                        <span className={`font-semibold text-sm ${selected ? 'text-brand-700' : 'text-gray-700'}`}>
                          {opt.label}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 ml-6">{opt.description}</p>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6">
                <label className="form-label">
                  Monthly Budget for Premium
                  <span className="font-normal text-gray-400 ml-2">
                    (${profile.monthlyBudget === 0 ? 'No limit' : profile.monthlyBudget}/mo)
                  </span>
                </label>
                <div className="relative mt-2">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="range"
                    min={0}
                    max={300}
                    step={10}
                    value={profile.monthlyBudget}
                    onChange={e => set('monthlyBudget', Number(e.target.value))}
                    className="w-full accent-brand-600"
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>$0 (No limit)</span>
                  <span>$300/mo</span>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-6 p-4 bg-brand-50 rounded-xl border border-brand-100">
                <p className="text-sm font-semibold text-brand-800 mb-2">Your Profile Summary</p>
                <div className="grid grid-cols-2 gap-2 text-xs text-brand-700">
                  <span>📍 ZIP: {profile.zipCode || '—'}</span>
                  <span>💊 Medications: {profile.medications.length}</span>
                  <span>🏥 Conditions: {profile.healthConditions.length}</span>
                  <span>👨‍⚕️ Doctors: {profile.preferredDoctors.length}</span>
                  <span>🎯 Priorities: {profile.priorities.length}</span>
                  <span>💰 Budget: {profile.monthlyBudget === 0 ? 'No limit' : `$${profile.monthlyBudget}/mo`}</span>
                </div>
              </div>
            </div>
          )}

          {/* ── Navigation ───────────────────────────────────────────────── */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={back}
              disabled={step === 1}
              className="btn-secondary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            {step < 4 ? (
              <button type="button" onClick={next} className="btn-primary">
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="btn-primary min-w-48 justify-center"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing Plans…
                  </>
                ) : (
                  <>
                    Get My Recommendations
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Your information is not stored or shared. This tool is for educational purposes only.
        </p>
      </main>
    </div>
  )
}
