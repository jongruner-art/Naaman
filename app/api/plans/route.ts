import { NextRequest, NextResponse } from 'next/server'
import { fetchMedicarePlans, fetchCountyFromZip, enrichFormularyData } from '@/lib/cms-api'
import type { PlanSearchRequest, MedicarePlan } from '@/lib/types'

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(req: NextRequest) {
  try {
    const body: PlanSearchRequest & { medications?: Array<{ name: string }> } = await req.json()
    const { zipCode, medications = [] } = body

    if (!zipCode || !/^\d{5}$/.test(zipCode)) {
      return NextResponse.json({ error: 'Invalid ZIP code' }, { status: 400 })
    }

    // 1. Resolve county/state from ZIP
    let county = body.county ?? ''
    let state  = body.state  ?? ''
    if (!county || !state) {
      const geo = await fetchCountyFromZip(zipCode)
      if (geo) {
        county = geo.county
        state  = geo.state
      }
    }

    // 2. Fetch plans from CMS (with curated fallback)
    const year = body.year ?? 2025
    let plans = await fetchMedicarePlans(zipCode, county, state, year)

    // 3. Enrich formulary data for submitted medications
    if (medications.length > 0) {
      plans = await enrichFormularyData(plans, medications)
    }

    return NextResponse.json({
      plans,
      meta: {
        zipCode,
        county,
        state,
        year,
        totalPlans: plans.length,
        dataSource: 'CMS Medicare Plan Data / Naaman Insights Curated',
      }
    })
  } catch (err) {
    console.error('[/api/plans] error:', err)
    return NextResponse.json({ error: 'Failed to fetch plans' }, { status: 500 })
  }
}
