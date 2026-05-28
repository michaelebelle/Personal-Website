'use client'

import { useState, useEffect } from 'react'

// ── Types ──────────────────────────────────────────────────────────────────
interface ChallengeState {
  startDate: string | null
  daily: Record<string, Record<string, boolean>>   // 'YYYY-MM-DD' → id → done
  weekly: Record<string, Record<string, boolean>>  // week-Monday-ISO → id → done
  lastHaircutDate: string | null
  rulesText: string
}

// ── Date helpers ───────────────────────────────────────────────────────────
function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

function yesterdayISO() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().slice(0, 10)
}

function mondayOfWeek(date = new Date()) {
  const d = new Date(date)
  const day = d.getDay()
  d.setDate(d.getDate() - (day === 0 ? 6 : day - 1))
  return d.toISOString().slice(0, 10)
}

function lastMondayISO() {
  const d = new Date()
  d.setDate(d.getDate() - 7)
  return mondayOfWeek(d)
}

function daysBetween(a: string, b: string) {
  return Math.floor(
    (new Date(b).getTime() - new Date(a).getTime()) / 86400000
  )
}

function currentDay(startDate: string) {
  const diff = daysBetween(startDate, todayISO())
  return Math.max(1, diff + 1)
}

function formatDate(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}

// ── Rules data ─────────────────────────────────────────────────────────────
function getDailyTier1(day: number) {
  const hingeLabel =
    day <= 15
      ? 'No Hinge today (Days 1–15: none)'
      : day <= 30
      ? 'Hinge rule: max 1x this week, 15 min, not after 8pm'
      : 'Hinge rule: max 2x this week, 15 min, not after 8pm'

  return [
    { id: 'no-social',  label: 'No social media on phone' },
    { id: 'no-women',   label: 'No looking up women' },
    { id: 'no-porn',    label: 'No porn / peeking' },
    { id: 'hinge',      label: hingeLabel },
    { id: 'career',     label: '30+ min: interview prep / AI learning / OMSCS / journal app' },
    { id: 'no-weed',    label: 'Weed: never alone, never owned' },
  ]
}

const DAILY_TIER2 = [
  { id: 'wakeup',    label: 'Up by 6am (workdays)' },
  { id: 'skincare',  label: 'Night skincare (azelaic + tretinoin)' },
]

const WEEKLY_TIER1 = [
  { id: 'workouts', label: '4+ workouts this week' },
]

const WEEKLY_TIER2 = [
  { id: 'martial-arts',  label: '2+ martial arts sessions' },
  { id: 'alcohol',       label: 'Alcohol: social only, ≤1x this week' },
  { id: 'eating-out',    label: 'Eating out: ≤2x this week' },
]

const REWARDS = [
  { days: 7,  label: 'Georgia Tech gear 🐝' },
  { days: 14, label: 'Athletic PT for hip 💪' },
  { days: 30, label: 'Private boxing lesson 🥊' },
  { days: 60, label: 'Watch ⌚' },
  { days: 90, label: 'Training vacation ✈️' },
]

const DEFAULT_RULES = `GET MONEY CHALLENGE — RULES (30–90 Days)

1. DOPAMINE DISCIPLINE  [Tier 1 — Cannot break]
   • No social media on phone
   • No looking up women
   • No porn / peeking
   • Hinge:
       Days 1–15  → No Hinge
       Days 16–30 → 1x/week, 15 min max, not after 8pm
       Day 31+    → 2x/week max, 15 min max, not after 8pm
       Hinge is for intentional dating, not boredom or validation

2. WAKE UP EARLY  [Tier 2]
   • Up by 6:00 AM on workdays (kickball/social exception allowed)
   • No rotting in bed

3. CAREER EVERY DAY  [Tier 1 — No zero days]
   Minimum 30 min/day:
   • Interview prep
   • AI/RAG learning
   • OMSCS
   • Journal app

4. TRAIN & STAY SHARP
   • 4+ workouts/week  [Tier 1]
   • 2+ martial arts sessions/week  [Tier 2]
   • Haircut every 2 weeks  [Tier 2]
   • Night skincare — azelaic + tretinoin  [Tier 2]

5. WEED, ALCOHOL, FOOD
   • Weed: never alone, never owned  [Tier 1]
   • Alcohol: social only, once a week max  [Tier 2]
   • Eating out: 2x a week max  [Tier 2]

6. PROTECT ENERGY  [Reminders]
   • No hero mode at Wells
   • Stop comparing yourself to others
   • Move when stressed — gym, café, walk, journal

CONSEQUENCES
   Relapse Days 1–15:
     → Delete Hinge for 30 days
     → Email Keerat: you owe him $20
     → 1 discomfort task: 6-mile run or 100 burpees

   Breaking Hinge rules:
     → 7-day Hinge ban`

const STORAGE_KEY = 'gmc-v1'

const INITIAL_STATE: ChallengeState = {
  startDate: null,
  daily: {},
  weekly: {},
  lastHaircutDate: null,
  rulesText: DEFAULT_RULES,
}

// ── Reusable CheckItem ─────────────────────────────────────────────────────
function CheckItem({
  label,
  checked,
  onChange,
  warning,
  locked,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
  warning?: string
  locked?: boolean
}) {
  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
        checked
          ? 'bg-zinc-50 border-zinc-100 opacity-60'
          : warning
          ? 'bg-red-50 border-red-200'
          : 'bg-white border-zinc-100 hover:border-zinc-200'
      }`}
    >
      <button
        onClick={() => !locked && onChange(!checked)}
        disabled={locked}
        className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${
          checked
            ? 'bg-zinc-900 border-zinc-900'
            : warning
            ? 'border-red-400 hover:border-red-600'
            : 'border-zinc-300 hover:border-zinc-500'
        }`}
      >
        {checked && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 10 8">
            <path
              d="M1 4l3 3 5-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
      <div className="flex-1 min-w-0">
        <p className={`text-sm leading-snug ${checked ? 'line-through text-zinc-400' : 'text-zinc-800'}`}>
          {label}
        </p>
        {warning && (
          <p className="text-xs text-red-500 mt-0.5 font-medium">⚠ {warning}</p>
        )}
      </div>
    </div>
  )
}

// ── Section header ─────────────────────────────────────────────────────────
function SectionHead({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className={`w-2 h-2 rounded-full ${color}`} />
      <span className={`text-xs font-semibold uppercase tracking-wider ${
        color.includes('red') ? 'text-red-600' : 'text-amber-600'
      }`}>
        {label}
      </span>
    </div>
  )
}

// ── Main page ──────────────────────────────────────────────────────────────
export default function ChallengePage() {
  const [state, setState] = useState<ChallengeState>(INITIAL_STATE)
  const [loaded, setLoaded] = useState(false)
  const [tab, setTab] = useState<'today' | 'week' | 'rules' | 'rewards'>('today')
  const [editingRules, setEditingRules] = useState(false)
  const [showBreaks, setShowBreaks] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setState(JSON.parse(saved))
    } catch {}
    setLoaded(true)
  }, [])

  const save = (next: ChallengeState) => {
    setState(next)
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
  }

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-3 h-3 bg-zinc-300 rounded-full animate-pulse" />
      </div>
    )
  }

  const today = todayISO()
  const yesterday = yesterdayISO()
  const wk = mondayOfWeek()
  const lastWk = lastMondayISO()

  const day = state.startDate ? currentDay(state.startDate) : 0
  const dailyTier1Items = getDailyTier1(day)

  const todayChecks  = state.daily[today]   ?? {}
  const yChecks      = state.daily[yesterday] ?? {}
  const weekChecks   = state.weekly[wk]     ?? {}
  const lastWkChecks = state.weekly[lastWk] ?? {}

  const setDaily  = (id: string, v: boolean) =>
    save({ ...state, daily:  { ...state.daily,  [today]: { ...todayChecks, [id]: v } } })
  const setWeekly = (id: string, v: boolean) =>
    save({ ...state, weekly: { ...state.weekly, [wk]:   { ...weekChecks,  [id]: v } } })

  // Tier 2 miss-twice detection
  const dailyMissedYesterday = (id: string) => {
    if (!state.startDate || yesterday < state.startDate) return false
    return yChecks[id] === false
  }
  const weeklyMissedLastWeek = (id: string) => {
    if (!state.startDate) return false
    return lastWkChecks[id] === false
  }

  // Haircut info
  const daysSince = state.lastHaircutDate ? daysBetween(state.lastHaircutDate, today) : null

  // Rewards
  const nextReward  = REWARDS.find(r => r.days > day)
  const lastReward  = [...REWARDS].reverse().find(r => r.days <= day)
  const firstUnearnedIdx = REWARDS.findIndex(r => r.days > day)

  // ── Start screen ──────────────────────────────────────────────────────────
  if (!state.startDate) {
    return (
      <div className="min-h-screen pt-14 flex flex-col items-center justify-center px-6 text-center">
        <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-4">Get Money Challenge</p>
        <h1 className="text-4xl font-bold text-zinc-900 mb-3 leading-tight">
          30–90 days.<br />No excuses.
        </h1>
        <p className="text-zinc-500 text-sm leading-relaxed max-w-sm mb-8">
          You know the rules. Lock in, track your days, and collect every reward.
        </p>
        <button
          onClick={() => save({ ...state, startDate: today })}
          className="bg-zinc-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-zinc-700 transition-colors text-sm"
        >
          Start Challenge — Day 1
        </button>
      </div>
    )
  }

  // ── Challenge UI ──────────────────────────────────────────────────────────
  const TABS = [
    { id: 'today',   label: 'Today' },
    { id: 'week',    label: 'This Week' },
    { id: 'rules',   label: 'Rules' },
    { id: 'rewards', label: 'Rewards' },
  ] as const

  return (
    <div className="min-h-screen pt-14">
      {/* Sticky header */}
      <div className="border-b border-zinc-200 bg-white sticky top-14 z-40">
        <div className="max-w-2xl mx-auto px-6">
          {/* Day counter row */}
          <div className="py-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-0.5">
                Get Money Challenge
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-zinc-900">Day {day}</span>
                <span className="text-sm text-zinc-400">/ 90</span>
              </div>
              {lastReward && (
                <p className="text-xs text-emerald-600 mt-0.5">✓ Earned: {lastReward.label}</p>
              )}
            </div>
            {nextReward && (
              <div className="text-right">
                <p className="text-xs text-zinc-400">Next reward</p>
                <p className="text-sm font-medium text-zinc-700">{nextReward.label}</p>
                <p className="text-xs font-mono text-zinc-400">{nextReward.days - day}d away</p>
              </div>
            )}
          </div>
          {/* Progress bar */}
          <div className="h-1 bg-zinc-100 rounded-full mb-4 overflow-hidden">
            <div
              className="h-full bg-zinc-900 rounded-full transition-all duration-700"
              style={{ width: `${Math.min((day / 90) * 100, 100)}%` }}
            />
          </div>
          {/* Tabs */}
          <div className="flex -mb-px">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                  tab === t.id
                    ? 'border-zinc-900 text-zinc-900'
                    : 'border-transparent text-zinc-400 hover:text-zinc-600'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-6 py-6 pb-20">

        {/* ── TODAY ──────────────────────────────────────────────────────── */}
        {tab === 'today' && (
          <div className="space-y-6">
            <p className="text-xs font-mono text-zinc-400">{formatDate(today)}</p>

            {/* Tier 1 daily */}
            <div>
              <SectionHead color="bg-red-500" label="Tier 1 — Cannot break" />
              <div className="space-y-2">
                {dailyTier1Items.map(item => (
                  <CheckItem
                    key={item.id}
                    label={item.label}
                    checked={!!todayChecks[item.id]}
                    onChange={v => setDaily(item.id, v)}
                  />
                ))}
              </div>
            </div>

            {/* Tier 2 daily */}
            <div>
              <SectionHead color="bg-amber-400" label="Tier 2 — Can miss, not twice in a row" />
              <div className="space-y-2">
                {DAILY_TIER2.map(item => {
                  const mustNotMiss = dailyMissedYesterday(item.id)
                  return (
                    <CheckItem
                      key={item.id}
                      label={item.label}
                      checked={!!todayChecks[item.id]}
                      onChange={v => setDaily(item.id, v)}
                      warning={mustNotMiss ? 'Missed yesterday — cannot skip today' : undefined}
                    />
                  )
                })}
              </div>
            </div>

            {/* Protect energy reminders */}
            <div className="bg-zinc-50 border border-zinc-100 rounded-xl p-4">
              <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                Protect energy — Reminders
              </p>
              <ul className="space-y-1.5 text-sm text-zinc-500">
                <li>— No hero mode at Wells.</li>
                <li>— Stop comparing yourself to others.</li>
                <li>— Move when stressed — gym, café, walk, journal.</li>
              </ul>
            </div>

            {/* Rule break */}
            <div className="text-center pt-2 space-y-3">
              <button
                onClick={() => setShowBreaks(!showBreaks)}
                className="text-xs text-zinc-400 hover:text-red-500 transition-colors underline underline-offset-2"
              >
                {showBreaks ? 'Hide' : 'Log a rule break'}
              </button>

              {showBreaks && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-left space-y-4">
                  <p className="text-sm font-semibold text-red-800">🚨 Consequences</p>

                  {day <= 15 && (
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-red-700">Relapse (Days 1–15):</p>
                      <ul className="text-xs text-red-600 space-y-1 pl-2">
                        <li>— Delete Hinge for 30 days</li>
                        <li>— 1 discomfort task: 6-mile run or 100 burpees</li>
                      </ul>
                      <a
                        href={`mailto:ebellem007@gmail.com?subject=Get Money Challenge — I owe Keerat $20&body=I broke the rules on Day ${day} of my Get Money Challenge. I owe Keerat $20.`}
                        className="mt-3 flex items-center justify-center gap-2 bg-red-600 text-white text-xs font-medium px-4 py-2.5 rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Send accountability email →
                      </a>
                    </div>
                  )}

                  <div>
                    <p className="text-xs font-medium text-red-700">Breaking Hinge rules:</p>
                    <p className="text-xs text-red-600 pl-2 mt-1">— 7-day Hinge ban</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── THIS WEEK ──────────────────────────────────────────────────── */}
        {tab === 'week' && (
          <div className="space-y-6">
            <p className="text-xs font-mono text-zinc-400">Week of {formatDate(wk)} — due Sunday</p>

            {/* Tier 1 weekly */}
            <div>
              <SectionHead color="bg-red-500" label="Tier 1 — Weekly" />
              <div className="space-y-2">
                {WEEKLY_TIER1.map(item => (
                  <CheckItem
                    key={item.id}
                    label={item.label}
                    checked={!!weekChecks[item.id]}
                    onChange={v => setWeekly(item.id, v)}
                  />
                ))}
              </div>
            </div>

            {/* Tier 2 weekly */}
            <div>
              <SectionHead color="bg-amber-400" label="Tier 2 — Weekly (due Sunday)" />
              <div className="space-y-2">
                {WEEKLY_TIER2.map(item => {
                  const mustNotMiss = weeklyMissedLastWeek(item.id)
                  return (
                    <CheckItem
                      key={item.id}
                      label={item.label}
                      checked={!!weekChecks[item.id]}
                      onChange={v => setWeekly(item.id, v)}
                      warning={mustNotMiss ? 'Missed last week — cannot skip this week' : undefined}
                    />
                  )
                })}
              </div>
            </div>

            {/* Haircut tracker */}
            <div className="border border-zinc-100 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                    Haircut Tracker
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">Tier 2 — every 2 weeks</p>
                </div>
                <button
                  onClick={() => save({ ...state, lastHaircutDate: today })}
                  className="text-xs border border-zinc-200 rounded-lg px-3 py-1.5 text-zinc-600 hover:bg-zinc-50 transition-colors"
                >
                  Log haircut today
                </button>
              </div>

              {state.lastHaircutDate ? (
                <div>
                  <p className="text-sm text-zinc-700">
                    Last cut: <span className="font-mono text-zinc-500">{formatDate(state.lastHaircutDate)}</span>
                  </p>
                  <p className={`text-xs mt-0.5 font-medium ${
                    daysSince! >= 21 ? 'text-red-500' :
                    daysSince! >= 14 ? 'text-amber-500' :
                    'text-zinc-400'
                  }`}>
                    {daysSince} days ago
                    {daysSince! >= 21 && ' — overdue, book it'}
                    {daysSince! >= 14 && daysSince! < 21 && ' — time to book'}
                    {daysSince! < 14 && ' — you\'re good'}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-zinc-400">No haircut logged yet</p>
              )}
            </div>
          </div>
        )}

        {/* ── RULES ──────────────────────────────────────────────────────── */}
        {tab === 'rules' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Your Rules</p>
              <div className="flex gap-2">
                {editingRules ? (
                  <>
                    <button
                      onClick={() => setEditingRules(false)}
                      className="text-xs border border-zinc-200 rounded-lg px-3 py-1.5 text-zinc-500 hover:bg-zinc-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => setEditingRules(false)}
                      className="text-xs bg-zinc-900 text-white rounded-lg px-3 py-1.5 hover:bg-zinc-700 transition-colors"
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      if (day < 30) {
                        const ok = window.confirm(
                          `You're on Day ${day} of 30. Are you sure you want to edit the rules before completing the first 30 days?`
                        )
                        if (!ok) return
                      }
                      setEditingRules(true)
                    }}
                    className="text-xs border border-zinc-200 rounded-lg px-3 py-1.5 text-zinc-600 hover:bg-zinc-50 transition-colors"
                  >
                    {day < 30 ? '🔒 Edit rules' : 'Edit rules'}
                  </button>
                )}
              </div>
            </div>

            {day < 30 && !editingRules && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                <p className="text-xs text-amber-700 font-medium">
                  Rules are locked until Day 30. You're on Day {day} — {30 - day} day{30 - day !== 1 ? 's' : ''} to go.
                </p>
              </div>
            )}

            {editingRules ? (
              <textarea
                value={state.rulesText}
                onChange={e => save({ ...state, rulesText: e.target.value })}
                className="w-full h-[28rem] font-mono text-xs text-zinc-700 bg-zinc-50 border border-zinc-200 rounded-xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-zinc-300 leading-relaxed"
                spellCheck={false}
              />
            ) : (
              <pre className="whitespace-pre-wrap font-mono text-xs text-zinc-600 bg-zinc-50 border border-zinc-100 rounded-xl p-4 leading-relaxed overflow-x-auto">
                {state.rulesText}
              </pre>
            )}
          </div>
        )}

        {/* ── REWARDS ────────────────────────────────────────────────────── */}
        {tab === 'rewards' && (
          <div className="space-y-3">
            <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-4">Milestones</p>
            {REWARDS.map((r, i) => {
              const earned  = day >= r.days
              const isNext  = i === firstUnearnedIdx
              return (
                <div
                  key={r.days}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                    earned
                      ? 'bg-emerald-50 border-emerald-200'
                      : isNext
                      ? 'bg-white border-zinc-200 shadow-sm'
                      : 'bg-zinc-50 border-zinc-100 opacity-50'
                  }`}
                >
                  {/* Day circle */}
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                    earned ? 'bg-emerald-500 text-white' : isNext ? 'bg-zinc-100 text-zinc-700' : 'bg-zinc-100 text-zinc-400'
                  }`}>
                    {earned ? '✓' : r.days}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${earned ? 'text-emerald-800' : 'text-zinc-700'}`}>
                      {r.label}
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {earned
                        ? 'Earned — go collect it'
                        : isNext
                        ? `${r.days - day} day${r.days - day !== 1 ? 's' : ''} away`
                        : `Day ${r.days}`}
                    </p>
                  </div>
                  {isNext && (
                    <span className="text-xs bg-zinc-100 text-zinc-500 px-2 py-0.5 rounded-full shrink-0">
                      Next up
                    </span>
                  )}
                </div>
              )
            })}

            {/* Reset */}
            <div className="text-center pt-6">
              <button
                onClick={() => {
                  const ok = window.confirm('Reset the entire challenge? This cannot be undone.')
                  if (ok) save(INITIAL_STATE)
                }}
                className="text-xs text-zinc-300 hover:text-red-400 transition-colors underline underline-offset-2"
              >
                Reset challenge
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
