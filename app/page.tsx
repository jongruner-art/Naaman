'use client'

import Link from 'next/link'
import {
  Shield, Star, Brain, Search, CheckCircle2,
  ArrowRight, ChevronRight, Award, Users, TrendingUp
} from 'lucide-react'

// ─── Stat card ────────────────────────────────────────────────────────────────
function StatCard({ value, label, icon: Icon }: {
  value: string; label: string; icon: React.ElementType
}) {
  return (
    <div className="flex flex-col items-center text-center p-6">
      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-3">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-4xl font-bold text-white">{value}</p>
      <p className="text-blue-200 text-sm mt-1">{label}</p>
    </div>
  )
}

// ─── Feature card ─────────────────────────────────────────────────────────────
function FeatureCard({ icon: Icon, title, description, color }: {
  icon: React.ElementType; title: string; description: string; color: string
}) {
  return (
    <div className="card p-6 hover:shadow-md transition-shadow duration-200 group">
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="font-semibold text-gray-900 text-lg mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
  )
}

// ─── How it works step ────────────────────────────────────────────────────────
function Step({ number, title, description }: {
  number: number; title: string; description: string
}) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-sm">
        {number}
      </div>
      <div className="pt-1">
        <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
    </div>
  )
}

// ─── Carrier badge ────────────────────────────────────────────────────────────
function CarrierBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-700 text-sm font-medium shadow-sm">
      {name}
    </span>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">
              Naaman <span className="text-brand-600">Insights</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">How it Works</a>
            <a href="#carriers" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Carriers</a>
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Features</a>
          </nav>
          <Link href="/search" className="btn-primary text-sm py-2 px-4">
            Get My Recommendations
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="bg-hero-gradient pt-20 pb-32 relative overflow-hidden">
        {/* decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/5 -translate-x-1/3 translate-y-1/3" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-100 text-sm font-medium mb-6">
              <Brain className="w-4 h-4 text-blue-300" />
              AI-Powered Medicare Plan Matching
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
              Find Your Perfect
              <br />
              <span className="text-blue-200">Medicare Plan</span>
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed mb-10 max-w-2xl mx-auto">
              We analyze formularies, provider networks, and benefits across
              the top Medicare carriers using AI to deliver your personalized
              top‑3 plan recommendations — in minutes, not weeks.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/search" className="btn-primary text-base py-4 px-8 shadow-xl">
                Start My Free Analysis
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#how-it-works" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white border border-white/30 hover:bg-white/10 transition-all duration-150">
                See How it Works
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Hero stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
            <StatCard value="8+" label="Top Carriers Analyzed" icon={Shield} />
            <StatCard value="AI" label="Claude-Powered Matching" icon={Brain} />
            <StatCard value="5★" label="CMS Star Rating Data" icon={Star} />
            <StatCard value="100%" label="Free — No Hidden Fees" icon={CheckCircle2} />
          </div>
        </div>
      </section>

      {/* ── Carriers ───────────────────────────────────────────────────────── */}
      <section id="carriers" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
            Plans from America&apos;s Leading Medicare Carriers
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Humana', 'UnitedHealthcare', 'Aetna', 'BlueCross BlueShield',
              'Cigna', 'WellCare', 'Kaiser Permanente', 'Devoted Health',
              'Molina Healthcare', 'Centene', 'SCAN Health Plan', 'Clover Health'
            ].map(name => <CarrierBadge key={name} name={name} />)}
          </div>
        </div>
      </section>

      {/* ── How it Works ───────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Get Your Recommendations in 3 Steps
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Our AI analyzes thousands of plan data points to find the best match for your specific situation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Step
                number={1}
                title="Tell Us About You"
                description="Enter your ZIP code, medications, preferred doctors, health conditions, and coverage priorities. Takes about 3 minutes."
              />
              <Step
                number={2}
                title="AI Analyzes Your Options"
                description="Our Claude-powered AI cross-references your profile against formularies, networks, and benefits from 8+ Medicare carriers in your area."
              />
              <Step
                number={3}
                title="Get Your Top 3 Picks"
                description="Receive ranked plan recommendations with match scores, cost estimates, and plain-English explanations of why each plan fits your needs."
              />
            </div>
            <div className="card p-8 bg-gradient-to-br from-brand-50 to-brand-100 border-brand-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-brand-900">AI Match Analysis</p>
                  <p className="text-brand-600 text-xs">Powered by Claude Opus</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Formulary Coverage', value: '94%', color: 'bg-green-500' },
                  { label: 'Network Match', value: '87%', color: 'bg-blue-500' },
                  { label: 'Cost Efficiency', value: '91%', color: 'bg-purple-500' },
                  { label: 'Extra Benefits', value: '78%', color: 'bg-orange-500' },
                ].map(({ label, value, color }) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">{label}</span>
                      <span className="font-semibold text-gray-900">{value}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${color} rounded-full`}
                        style={{ width: value }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-white rounded-xl border border-brand-200">
                <p className="text-xs text-gray-500 leading-relaxed">
                  <span className="font-semibold text-brand-700">Top Match:</span> Humana Gold Plus (HMO) —
                  All 4 of your medications are covered at Tier 1–2, $0 premium,
                  and includes comprehensive dental & vision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────────────────── */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Choose with Confidence
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Real data, real AI analysis, real peace of mind.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard
              icon={Search}
              title="Formulary Lookup"
              description="Verify your exact medications are covered and at what tier and cost under each plan's drug formulary."
              color="bg-brand-600"
            />
            <FeatureCard
              icon={Users}
              title="Provider Network Check"
              description="See if your preferred doctors and specialists are in-network before you enroll."
              color="bg-accent-600"
            />
            <FeatureCard
              icon={Star}
              title="CMS Star Ratings"
              description="Filter plans by official CMS quality star ratings to ensure you get a high-quality plan."
              color="bg-amber-500"
            />
            <FeatureCard
              icon={TrendingUp}
              title="True Cost Estimate"
              description="AI calculates your estimated annual out-of-pocket costs based on your medications and health conditions."
              color="bg-green-600"
            />
            <FeatureCard
              icon={Award}
              title="Extra Benefits Analysis"
              description="Compare dental, vision, hearing, OTC allowances, transportation, and fitness benefits side by side."
              color="bg-purple-600"
            />
            <FeatureCard
              icon={Brain}
              title="AI-Powered Matching"
              description="Claude's advanced AI weighs hundreds of factors to produce a ranked list tailored specifically to you."
              color="bg-rose-600"
            />
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-hero-gradient">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Find Your Best Medicare Plan?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Free, unbiased AI analysis. No spam, no sales calls, no commitment.
          </p>
          <Link href="/search" className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-bold text-brand-700 bg-white hover:bg-blue-50 transition-all duration-150 shadow-xl text-lg">
            Start My Free Analysis
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-blue-200 text-xs mt-4">
            By using this tool you agree it is for informational purposes. Always consult a licensed Medicare agent before enrolling.
          </p>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-white">Naaman Insights</span>
            </div>
            <p className="text-xs text-center">
              Not affiliated with CMS or the Federal Government. Plan data sourced from public CMS datasets.
              This tool is for educational purposes only.
            </p>
            <p className="text-xs">© {new Date().getFullYear()} Naaman Insights</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
