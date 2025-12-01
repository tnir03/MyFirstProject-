import { DollarSign, TrendingUp, TrendingDown, PieChart } from 'lucide-react'

export default function Budget({ budget, suppliers, wedding }) {
  // Calculate totals
  const totalBudget = wedding.totalBudget
  const totalQuoted = suppliers.reduce((sum, s) => sum + s.quotedPrice, 0)
  const totalPaid = suppliers.reduce((sum, s) => 
    sum + s.payments.reduce((pSum, p) => pSum + p.amount, 0), 0
  )
  const totalRemaining = totalQuoted - totalPaid

  // Group spending by category
  const spendingByCategory = suppliers.reduce((acc, supplier) => {
    const paid = supplier.payments.reduce((sum, p) => sum + p.amount, 0)
    if (!acc[supplier.type]) {
      acc[supplier.type] = { quoted: 0, paid: 0 }
    }
    acc[supplier.type].quoted += supplier.quotedPrice
    acc[supplier.type].paid += paid
    return acc
  }, {})

  // Calculate budget vs actual per category
  const budgetComparison = budget.map(cat => {
    const actual = spendingByCategory[cat.name] || { quoted: 0, paid: 0 }
    return {
      ...cat,
      quoted: actual.quoted,
      paid: actual.paid,
      variance: cat.allocated - actual.quoted
    }
  })

  const StatCard = ({ label, value, subValue, icon: Icon, color, bgColor }) => (
    <div className="bg-white rounded-2xl p-6 border border-stone-100">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-stone-500 mb-1">{label}</p>
          <p className="text-3xl font-display font-bold text-stone-800">{value}</p>
          {subValue && <p className="text-sm text-stone-400 mt-1">{subValue}</p>}
        </div>
        <div className={`w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-stone-800">Budget & Costs</h1>
        <p className="text-stone-500 mt-1">Track your wedding expenses and stay on budget</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Budget"
          value={`$${totalBudget.toLocaleString()}`}
          icon={DollarSign}
          color="text-stone-600"
          bgColor="bg-stone-100"
        />
        <StatCard 
          label="Total Quoted"
          value={`$${totalQuoted.toLocaleString()}`}
          subValue={`${Math.round((totalQuoted/totalBudget)*100)}% of budget`}
          icon={PieChart}
          color="text-blush-600"
          bgColor="bg-blush-50"
        />
        <StatCard 
          label="Amount Paid"
          value={`$${totalPaid.toLocaleString()}`}
          subValue={`${Math.round((totalPaid/totalQuoted)*100)}% of quoted`}
          icon={TrendingUp}
          color="text-sage-600"
          bgColor="bg-sage-50"
        />
        <StatCard 
          label="Still to Pay"
          value={`$${totalRemaining.toLocaleString()}`}
          icon={TrendingDown}
          color="text-champagne-700"
          bgColor="bg-champagne-50"
        />
      </div>

      {/* Budget Progress */}
      <div className="bg-white rounded-2xl border border-stone-100 p-6">
        <h2 className="text-lg font-semibold text-stone-800 mb-4">Overall Progress</h2>
        
        <div className="space-y-4">
          {/* Budget Bar */}
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-stone-600">Budget Usage</span>
              <span className="text-stone-400">${totalQuoted.toLocaleString()} of ${totalBudget.toLocaleString()}</span>
            </div>
            <div className="h-6 bg-stone-100 rounded-full overflow-hidden relative">
              <div 
                className={`h-full rounded-full transition-all ${
                  totalQuoted > totalBudget ? 'bg-red-500' : 'bg-sage-500'
                }`}
                style={{ width: `${Math.min((totalQuoted/totalBudget)*100, 100)}%` }}
              />
              {totalQuoted > totalBudget && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-medium text-white">Over budget!</span>
                </div>
              )}
            </div>
          </div>

          {/* Payment Bar */}
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-stone-600">Payment Progress</span>
              <span className="text-stone-400">${totalPaid.toLocaleString()} paid of ${totalQuoted.toLocaleString()}</span>
            </div>
            <div className="h-6 bg-stone-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-champagne-400 to-champagne-500 rounded-full transition-all"
                style={{ width: `${(totalPaid/totalQuoted)*100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-2xl border border-stone-100 p-6">
        <h2 className="text-lg font-semibold text-stone-800 mb-6">Budget by Category</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-stone-100">
                <th className="text-left py-3 px-4 text-sm font-semibold text-stone-600">Category</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-stone-600">Allocated</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-stone-600">Quoted</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-stone-600">Paid</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-stone-600">Variance</th>
                <th className="py-3 px-4 text-sm font-semibold text-stone-600 w-40">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {budgetComparison.map(cat => (
                <tr key={cat.name} className="hover:bg-stone-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="font-medium text-stone-700">{cat.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-stone-600">
                    ${cat.allocated.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 text-right text-stone-600">
                    ${cat.quoted.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 text-right text-sage-600 font-medium">
                    ${cat.paid.toLocaleString()}
                  </td>
                  <td className={`py-4 px-4 text-right font-medium ${
                    cat.variance >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {cat.variance >= 0 ? '+' : ''}{cat.variance.toLocaleString()}
                  </td>
                  <td className="py-4 px-4">
                    <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all"
                        style={{ 
                          width: cat.allocated > 0 ? `${Math.min((cat.quoted/cat.allocated)*100, 100)}%` : '0%',
                          backgroundColor: cat.quoted > cat.allocated ? '#ef4444' : cat.color
                        }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-stone-200 bg-stone-50 font-semibold">
                <td className="py-4 px-4 text-stone-800">Total</td>
                <td className="py-4 px-4 text-right text-stone-800">${totalBudget.toLocaleString()}</td>
                <td className="py-4 px-4 text-right text-stone-800">${totalQuoted.toLocaleString()}</td>
                <td className="py-4 px-4 text-right text-sage-700">${totalPaid.toLocaleString()}</td>
                <td className={`py-4 px-4 text-right ${
                  totalBudget - totalQuoted >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {totalBudget - totalQuoted >= 0 ? '+' : ''}${(totalBudget - totalQuoted).toLocaleString()}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Visual Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending by Category Bars */}
        <div className="bg-white rounded-2xl border border-stone-100 p-6">
          <h2 className="text-lg font-semibold text-stone-800 mb-6">Spending Distribution</h2>
          <div className="space-y-4">
            {budgetComparison
              .filter(cat => cat.quoted > 0)
              .sort((a, b) => b.quoted - a.quoted)
              .map(cat => (
                <div key={cat.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-stone-600">{cat.name}</span>
                    <span className="text-stone-500">${cat.quoted.toLocaleString()}</span>
                  </div>
                  <div className="h-4 bg-stone-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all"
                      style={{ 
                        width: `${(cat.quoted/totalQuoted)*100}%`,
                        backgroundColor: cat.color
                      }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Quick Tips */}
        <div className="bg-gradient-to-br from-sage-50 to-blush-50 rounded-2xl border border-stone-100 p-6">
          <h2 className="text-lg font-semibold text-stone-800 mb-4">💡 Budget Tips</h2>
          <ul className="space-y-3 text-stone-600">
            <li className="flex items-start gap-2">
              <span className="text-sage-600">✓</span>
              <span>Keep 5-10% of your budget as contingency for unexpected costs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sage-600">✓</span>
              <span>Track deposits and final payments separately to manage cash flow</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sage-600">✓</span>
              <span>Review vendor contracts for hidden fees before signing</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sage-600">✓</span>
              <span>Consider off-peak dates or Fridays for potential savings</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sage-600">✓</span>
              <span>Get quotes from at least 3 vendors before deciding</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

