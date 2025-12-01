import { 
  Users, 
  DollarSign, 
  Gift, 
  TrendingUp,
  UserCheck,
  UserX,
  PieChart,
  BarChart3
} from 'lucide-react'

export default function Analysis({ guests, budget, suppliers, wedding }) {
  // Calculate attendance stats
  const confirmedGuests = guests.filter(g => g.rsvpStatus === 'confirmed')
  const arrivedGuests = guests.filter(g => g.arrived)
  const noShows = confirmedGuests.filter(g => !g.arrived)
  const plusOnesConfirmed = confirmedGuests.filter(g => g.plusOne).length
  
  // Calculate gift stats
  const totalGifts = guests.reduce((sum, g) => sum + (g.giftAmount || 0), 0)
  const giftGivers = guests.filter(g => g.giftAmount > 0).length
  const averageGift = giftGivers > 0 ? totalGifts / giftGivers : 0
  const highestGift = Math.max(...guests.map(g => g.giftAmount || 0))
  
  // Calculate cost stats
  const totalSpent = suppliers.reduce((sum, s) => 
    sum + s.payments.reduce((pSum, p) => pSum + p.amount, 0), 0
  )
  const totalQuoted = suppliers.reduce((sum, s) => sum + s.quotedPrice, 0)
  const costPerGuest = arrivedGuests.length > 0 ? totalSpent / arrivedGuests.length : 0
  const netCost = totalSpent - totalGifts

  // Meal breakdown
  const mealBreakdown = confirmedGuests.reduce((acc, guest) => {
    const meal = guest.mealPreference || 'Not specified'
    acc[meal] = (acc[meal] || 0) + 1
    return acc
  }, {})

  // Gifts by relationship
  const giftsByRelationship = guests.reduce((acc, guest) => {
    if (guest.giftAmount > 0) {
      const rel = guest.relationship
      if (!acc[rel]) acc[rel] = { total: 0, count: 0 }
      acc[rel].total += guest.giftAmount
      acc[rel].count++
    }
    return acc
  }, {})

  const StatCard = ({ icon: Icon, label, value, subValue, color, bgColor }) => (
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
        <h1 className="text-3xl font-display font-bold text-stone-800">Post-Event Analysis</h1>
        <p className="text-stone-500 mt-1">Review attendance, gifts, and overall event metrics</p>
      </div>

      {/* Attendance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={UserCheck}
          label="Guests Arrived"
          value={arrivedGuests.length}
          subValue={`${confirmedGuests.length} confirmed`}
          color="text-green-600"
          bgColor="bg-green-50"
        />
        <StatCard 
          icon={UserX}
          label="No Shows"
          value={noShows.length}
          subValue={confirmedGuests.length > 0 ? `${Math.round((noShows.length/confirmedGuests.length)*100)}% of confirmed` : '0%'}
          color="text-red-600"
          bgColor="bg-red-50"
        />
        <StatCard 
          icon={Users}
          label="Total Attendance"
          value={arrivedGuests.length + plusOnesConfirmed}
          subValue={`incl. ${plusOnesConfirmed} plus-ones`}
          color="text-sage-600"
          bgColor="bg-sage-50"
        />
        <StatCard 
          icon={PieChart}
          label="Attendance Rate"
          value={confirmedGuests.length > 0 ? `${Math.round((arrivedGuests.length/confirmedGuests.length)*100)}%` : '0%'}
          subValue="of confirmed guests"
          color="text-blush-600"
          bgColor="bg-blush-50"
        />
      </div>

      {/* Gift Stats */}
      <div className="bg-white rounded-2xl border border-stone-100 p-6">
        <h2 className="text-lg font-semibold text-stone-800 flex items-center gap-2 mb-6">
          <Gift className="w-5 h-5 text-sage-600" />
          Gift Summary
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="text-center p-4 bg-sage-50 rounded-xl">
            <p className="text-sm text-stone-500 mb-1">Total Gifts</p>
            <p className="text-3xl font-display font-bold text-sage-700">${totalGifts.toLocaleString()}</p>
          </div>
          <div className="text-center p-4 bg-stone-50 rounded-xl">
            <p className="text-sm text-stone-500 mb-1">Average Gift</p>
            <p className="text-3xl font-display font-bold text-stone-700">${Math.round(averageGift).toLocaleString()}</p>
          </div>
          <div className="text-center p-4 bg-champagne-50 rounded-xl">
            <p className="text-sm text-stone-500 mb-1">Highest Gift</p>
            <p className="text-3xl font-display font-bold text-champagne-700">${highestGift.toLocaleString()}</p>
          </div>
          <div className="text-center p-4 bg-blush-50 rounded-xl">
            <p className="text-sm text-stone-500 mb-1">Gift Givers</p>
            <p className="text-3xl font-display font-bold text-blush-700">{giftGivers}</p>
          </div>
        </div>

        {/* Gifts by Relationship */}
        <h3 className="font-medium text-stone-700 mb-4">Gifts by Relationship</h3>
        <div className="space-y-3">
          {Object.entries(giftsByRelationship)
            .sort((a, b) => b[1].total - a[1].total)
            .slice(0, 8)
            .map(([relationship, data]) => (
              <div key={relationship} className="flex items-center gap-4">
                <div className="w-32 text-sm text-stone-600 truncate">{relationship}</div>
                <div className="flex-1 h-4 bg-stone-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-sage-400 to-sage-500 rounded-full"
                    style={{ width: `${(data.total/totalGifts)*100}%` }}
                  />
                </div>
                <div className="w-24 text-right text-sm">
                  <span className="font-medium text-stone-700">${data.total.toLocaleString()}</span>
                  <span className="text-stone-400"> ({data.count})</span>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Financial Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-stone-100 p-6">
          <h2 className="text-lg font-semibold text-stone-800 flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-sage-600" />
            Financial Summary
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-stone-100">
              <span className="text-stone-600">Total Budget</span>
              <span className="font-semibold text-stone-800">${wedding.totalBudget.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-stone-100">
              <span className="text-stone-600">Total Quoted</span>
              <span className="font-semibold text-stone-800">${totalQuoted.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-stone-100">
              <span className="text-stone-600">Total Spent</span>
              <span className="font-semibold text-sage-600">${totalSpent.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-stone-100">
              <span className="text-stone-600">Total Gifts Received</span>
              <span className="font-semibold text-green-600">+${totalGifts.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-stone-100">
              <span className="text-stone-600">Cost Per Guest</span>
              <span className="font-semibold text-stone-800">${Math.round(costPerGuest).toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between py-4 bg-stone-50 rounded-lg px-4 -mx-4">
              <span className="font-medium text-stone-700">Net Cost (Spent - Gifts)</span>
              <span className={`font-bold text-xl ${netCost > 0 ? 'text-red-600' : 'text-green-600'}`}>
                {netCost > 0 ? '' : '+'}${Math.abs(netCost).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-100 p-6">
          <h2 className="text-lg font-semibold text-stone-800 flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-sage-600" />
            Meal Preferences
          </h2>
          
          <div className="space-y-3">
            {Object.entries(mealBreakdown)
              .sort((a, b) => b[1] - a[1])
              .map(([meal, count]) => (
                <div key={meal} className="flex items-center gap-4">
                  <div className="w-28 text-sm text-stone-600 capitalize">{meal}</div>
                  <div className="flex-1 h-6 bg-stone-100 rounded-lg overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blush-300 to-blush-400 rounded-lg flex items-center justify-end px-2"
                      style={{ width: `${(count/confirmedGuests.length)*100}%` }}
                    >
                      <span className="text-xs font-medium text-white">{count}</span>
                    </div>
                  </div>
                  <div className="w-12 text-right text-sm text-stone-400">
                    {Math.round((count/confirmedGuests.length)*100)}%
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Guest Details Table */}
      <div className="bg-white rounded-2xl border border-stone-100 p-6">
        <h2 className="text-lg font-semibold text-stone-800 mb-6">Guest Gift Details</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-stone-100">
                <th className="text-left py-3 px-4 text-sm font-semibold text-stone-600">Guest</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-stone-600">Relationship</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-stone-600">RSVP</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-stone-600">Arrived</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-stone-600">Gift Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {guests
                .sort((a, b) => (b.giftAmount || 0) - (a.giftAmount || 0))
                .slice(0, 15)
                .map(guest => (
                  <tr key={guest.id} className="hover:bg-stone-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-sage-100 flex items-center justify-center">
                          <span className="text-xs font-medium text-sage-700">
                            {guest.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-medium text-stone-700">{guest.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-stone-600">{guest.relationship}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                        guest.rsvpStatus === 'confirmed' ? 'bg-green-100 text-green-700' :
                        guest.rsvpStatus === 'declined' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {guest.rsvpStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {guest.arrived ? (
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100">
                          <UserCheck className="w-4 h-4 text-green-600" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-stone-100">
                          <UserX className="w-4 h-4 text-stone-400" />
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {guest.giftAmount > 0 ? (
                        <span className="font-semibold text-sage-600">${guest.giftAmount.toLocaleString()}</span>
                      ) : (
                        <span className="text-stone-400">-</span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

