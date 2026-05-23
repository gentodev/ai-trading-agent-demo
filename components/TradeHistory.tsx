"use client"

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

export function TradeHistory({ trades }: { trades: Trade[] }) {
  const formatPrice = (price: number) => {
    if (price > 1000) return price.toLocaleString(undefined, { maximumFractionDigits: 0 })
    if (price > 1) return price.toFixed(2)
    return price.toFixed(4)
  }

  const formatTime = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-white mb-4">Recent Trades</h2>
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
        <div className="grid grid-cols-7 gap-2 px-4 py-3 bg-slate-800 text-xs text-slate-400 font-medium uppercase">
          <span>Market</span>
          <span>Direction</span>
          <span>Entry</span>
          <span>Exit</span>
          <span>PnL</span>
          <span>Duration</span>
          <span>Time</span>
        </div>
        {trades.map(trade => (
          <div key={trade.id} className="grid grid-cols-7 gap-2 px-4 py-3 border-t border-slate-700/50 text-sm hover:bg-slate-700/20">
            <span className="text-white font-medium">{trade.market}</span>
            <span className={trade.direction === "long" ? "text-emerald-400" : "text-red-400"}>
              {trade.direction === "long" ? "↑ Long" : "↓ Short"}
            </span>
            <span className="text-slate-300 font-mono">${formatPrice(trade.entry)}</span>
            <span className="text-slate-300 font-mono">${formatPrice(trade.exit)}</span>
            <span className={`font-medium ${trade.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {trade.pnl >= 0 ? '+' : ''}{trade.pnl.toFixed(2)}%
            </span>
            <span className="text-slate-400">{trade.duration}</span>
            <span className="text-slate-500">{formatTime(trade.timestamp)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
