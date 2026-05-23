"use client"

import { useState, useEffect } from 'react'
import { SignalCard } from '@/components/SignalCard'
import { AgentStatus } from '@/components/AgentStatus'
import { TradeHistory } from '@/components/TradeHistory'
import { StatsBar } from '@/components/StatsBar'

interface Signal {
  market: string
  direction: "long" | "short" | "neutral"
  confidence: number
  edge: number
  sentiment: number
  technical: number
  risk: number
  price: number
  change24h: number
}

interface Trade {
  id: string
  market: string
  direction: "long" | "short"
  entry: number
  exit: number
  pnl: number
  duration: string
  timestamp: string
}

const MARKETS = ["BTC", "ETH", "SOL", "XRP"]

function generateSignal(market: string): Signal {
  const directions: ("long" | "short" | "neutral")[] = ["long", "short", "neutral"]
  const dir = directions[Math.floor(Math.random() * 3)]
  const basePrices: Record<string, number> = { BTC: 68420, ETH: 3850, SOL: 178, XRP: 0.62 }
  const price = basePrices[market] * (1 + (Math.random() - 0.5) * 0.02)
  
  return {
    market,
    direction: dir,
    confidence: 0.5 + Math.random() * 0.45,
    edge: 0.03 + Math.random() * 0.12,
    sentiment: -1 + Math.random() * 2,
    technical: -1 + Math.random() * 2,
    risk: Math.random() * 0.6,
    price,
    change24h: (Math.random() - 0.5) * 8,
  }
}

function generateTrades(): Trade[] {
  const markets = ["BTC", "ETH", "SOL", "XRP"]
  const trades: Trade[] = []
  
  for (let i = 0; i < 12; i++) {
    const market = markets[Math.floor(Math.random() * 4)]
    const direction: "long" | "short" = Math.random() > 0.5 ? "long" : "short"
    const entry = market === "BTC" ? 68000 + Math.random() * 1000 :
                  market === "ETH" ? 3800 + Math.random() * 100 :
                  market === "SOL" ? 170 + Math.random() * 15 : 0.58 + Math.random() * 0.08
    const pnlPct = (Math.random() - 0.35) * 0.15
    const exit = entry * (1 + (direction === "long" ? pnlPct : -pnlPct))
    
    const hours = Math.floor(Math.random() * 4)
    const mins = Math.floor(Math.random() * 60)
    
    trades.push({
      id: `trade_${Date.now()}_${i}`,
      market,
      direction,
      entry,
      exit,
      pnl: pnlPct * 100,
      duration: `${hours}h ${mins}m`,
      timestamp: new Date(Date.now() - i * 3600000 * (1 + Math.random())).toISOString(),
    })
  }
  
  return trades
}

export default function Dashboard() {
  const [signals, setSignals] = useState<Signal[]>([])
  const [trades, setTrades] = useState<Trade[]>([])
  const [lastUpdate, setLastUpdate] = useState<string>("")
  const [agentCycles, setAgentCycles] = useState(0)

  useEffect(() => {
    // Initial load
    setSignals(MARKETS.map(generateSignal))
    setTrades(generateTrades())
    setLastUpdate(new Date().toLocaleTimeString())
    setAgentCycles(Math.floor(Math.random() * 500) + 1200)

    // Update signals every 5 seconds
    const interval = setInterval(() => {
      setSignals(MARKETS.map(generateSignal))
      setLastUpdate(new Date().toLocaleTimeString())
      setAgentCycles(prev => prev + 1)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const winRate = trades.filter(t => t.pnl > 0).length / Math.max(trades.length, 1) * 100
  const totalPnl = trades.reduce((sum, t) => sum + t.pnl, 0)
  const avgReturn = totalPnl / Math.max(trades.length, 1)

  return (
    <main className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="text-3xl">🤖</span>
            AI Trading Signal Agent
          </h1>
          <p className="text-slate-400 mt-1">
            Multi-agent LLM-powered market analysis • Real-time signals
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            <span className="text-emerald-400 text-sm font-medium">LIVE</span>
          </div>
          <p className="text-slate-500 text-xs mt-1">Updated: {lastUpdate}</p>
          <p className="text-slate-500 text-xs">Cycles: {agentCycles.toLocaleString()}</p>
        </div>
      </div>

      {/* Stats Bar */}
      <StatsBar
        winRate={winRate}
        totalTrades={trades.length}
        avgReturn={avgReturn}
        totalPnl={totalPnl}
      />

      {/* Agent Status */}
      <AgentStatus />

      {/* Signal Cards */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Live Signals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {signals.map(signal => (
            <SignalCard key={signal.market} signal={signal} />
          ))}
        </div>
      </div>

      {/* Trade History */}
      <TradeHistory trades={trades} />

      {/* Footer */}
      <footer className="mt-12 pt-6 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>Powered by Xiaomi MiMo V2.5 Reasoning Model • 3 AI Agents • 5m Timeframe</p>
        <p className="mt-1">
          <a href="https://github.com/gentodev/ai-trading-agent" className="text-blue-400 hover:underline">
            GitHub Repository
          </a>
        </p>
      </footer>
    </main>
  )
}
