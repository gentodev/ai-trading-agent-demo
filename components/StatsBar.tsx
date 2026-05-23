"use client"

interface StatsBarProps {
  winRate: number
  totalTrades: number
  avgReturn: number
  totalPnl: number
}

export function StatsBar({ winRate, totalTrades, avgReturn, totalPnl }: StatsBarProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
        <p className="text-slate-400 text-sm">Win Rate</p>
        <p className={`text-2xl font-bold ${winRate >= 55 ? 'text-emerald-400' : 'text-yellow-400'}`}>
          {winRate.toFixed(1)}%
        </p>
      </div>
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
        <p className="text-slate-400 text-sm">Total Trades</p>
        <p className="text-2xl font-bold text-white">{totalTrades}</p>
      </div>
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
        <p className="text-slate-400 text-sm">Avg Return</p>
        <p className={`text-2xl font-bold ${avgReturn >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {avgReturn >= 0 ? '+' : ''}{avgReturn.toFixed(2)}%
        </p>
      </div>
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
        <p className="text-slate-400 text-sm">Total PnL</p>
        <p className={`text-2xl font-bold ${totalPnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {totalPnl >= 0 ? '+' : ''}{totalPnl.toFixed(2)}%
        </p>
      </div>
    </div>
  )
}
