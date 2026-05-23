"use client"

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

export function SignalCard({ signal }: { signal: Signal }) {
  const dirColor = signal.direction === "long" ? "text-emerald-400" :
                   signal.direction === "short" ? "text-red-400" : "text-slate-400"
  const dirBg = signal.direction === "long" ? "bg-emerald-400/10 border-emerald-400/30" :
                signal.direction === "short" ? "bg-red-400/10 border-red-400/30" :
                "bg-slate-400/10 border-slate-400/30"
  const dirIcon = signal.direction === "long" ? "↑" :
                  signal.direction === "short" ? "↓" : "→"

  const formatPrice = (price: number) => {
    if (price > 1000) return price.toLocaleString(undefined, { maximumFractionDigits: 0 })
    if (price > 1) return price.toFixed(2)
    return price.toFixed(4)
  }

  return (
    <div className={`rounded-xl border p-4 ${dirBg} transition-all hover:scale-[1.02]`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-white">{signal.market}</span>
          <span className="text-xs text-slate-400">/USDT</span>
        </div>
        <span className={`text-xl font-bold ${dirColor}`}>
          {dirIcon} {signal.direction.toUpperCase()}
        </span>
      </div>

      <div className="mb-3">
        <span className="text-2xl font-mono text-white">${formatPrice(signal.price)}</span>
        <span className={`ml-2 text-sm ${signal.change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {signal.change24h >= 0 ? '+' : ''}{signal.change24h.toFixed(2)}%
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Confidence</span>
          <span className="text-white font-medium">{(signal.confidence * 100).toFixed(1)}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-1.5">
          <div
            className="bg-blue-400 h-1.5 rounded-full transition-all"
            style={{ width: `${signal.confidence * 100}%` }}
          />
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Edge</span>
          <span className={`font-medium ${signal.edge >= 0.07 ? 'text-emerald-400' : 'text-yellow-400'}`}>
            {(signal.edge * 100).toFixed(1)}%
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-700">
          <div className="text-center">
            <p className="text-xs text-slate-500">Sentiment</p>
            <p className={`text-sm font-medium ${signal.sentiment > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {signal.sentiment > 0 ? '+' : ''}{signal.sentiment.toFixed(2)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-slate-500">Technical</p>
            <p className={`text-sm font-medium ${signal.technical > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {signal.technical > 0 ? '+' : ''}{signal.technical.toFixed(2)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-slate-500">Risk</p>
            <p className={`text-sm font-medium ${signal.risk < 0.4 ? 'text-emerald-400' : 'text-yellow-400'}`}>
              {(signal.risk * 100).toFixed(0)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
