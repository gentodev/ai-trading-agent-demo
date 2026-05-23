"use client"

import { useState, useEffect } from 'react'

interface Agent {
  name: string
  status: "active" | "processing" | "idle"
  weight: number
  lastRun: string
  tokensUsed: number
}

export function AgentStatus() {
  const [agents, setAgents] = useState<Agent[]>([
    { name: "Sentiment Agent", status: "active", weight: 0.42, lastRun: "2s ago", tokensUsed: 1240 },
    { name: "Technical Agent", status: "processing", weight: 0.33, lastRun: "1s ago", tokensUsed: 890 },
    { name: "Risk Agent", status: "active", weight: 0.25, lastRun: "3s ago", tokensUsed: 650 },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setAgents(prev => prev.map(agent => ({
        ...agent,
        status: ["active", "processing", "active"][Math.floor(Math.random() * 3)] as Agent["status"],
        lastRun: `${Math.floor(Math.random() * 5) + 1}s ago`,
        tokensUsed: agent.tokensUsed + Math.floor(Math.random() * 200),
      })))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const statusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-emerald-400"
      case "processing": return "bg-yellow-400 animate-pulse"
      default: return "bg-slate-400"
    }
  }

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-white mb-4">Agent Orchestra</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {agents.map(agent => (
          <div key={agent.name} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-medium">{agent.name}</span>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${statusColor(agent.status)}`}></span>
                <span className="text-xs text-slate-400 capitalize">{agent.status}</span>
              </div>
            </div>
            <div className="flex justify-between text-sm text-slate-400">
              <span>Weight: {(agent.weight * 100).toFixed(0)}%</span>
              <span>Last: {agent.lastRun}</span>
            </div>
            <div className="mt-2 text-xs text-slate-500">
              Tokens: {agent.tokensUsed.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
