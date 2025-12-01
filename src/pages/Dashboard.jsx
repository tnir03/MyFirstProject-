import { 
  CheckCircle2, 
  Clock, 
  Users, 
  DollarSign, 
  AlertCircle,
  TrendingUp,
  Calendar,
  Heart
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Dashboard({ wedding, tasks, guests, suppliers, budget }) {
  const { t, isRTL } = useLanguage()
  
  // Calculate statistics
  const totalTasks = tasks.length
  const completedTasks = tasks.filter(t => t.completed).length
  const overdueTasks = tasks.filter(t => !t.completed && new Date(t.dueDate) < new Date()).length
  
  const totalGuests = guests.length
  const confirmedGuests = guests.filter(g => g.rsvpStatus === 'confirmed').length
  const plusOnes = guests.filter(g => g.plusOne).length
  const pendingRsvps = guests.filter(g => g.rsvpStatus === 'pending').length
  
  const totalBudget = wedding.totalBudget
  const totalSpent = suppliers.reduce((sum, s) => 
    sum + s.payments.reduce((pSum, p) => pSum + p.amount, 0), 0
  )
  const totalQuoted = suppliers.reduce((sum, s) => sum + s.quotedPrice, 0)
  
  // Get upcoming tasks
  const upcomingTasks = tasks
    .filter(t => !t.completed)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5)

  // Calculate task completion by category
  const tasksByCategory = tasks.reduce((acc, task) => {
    if (!acc[task.category]) {
      acc[task.category] = { total: 0, completed: 0 }
    }
    acc[task.category].total++
    if (task.completed) acc[task.category].completed++
    return acc
  }, {})

  const StatCard = ({ icon: Icon, label, value, subValue, color, bgColor }) => (
    <div className="bg-white rounded-2xl p-6 border border-stone-100 card-hover">
      <div className={`flex items-start justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : ''}>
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
    <div className="space-y-8">
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : ''}>
          <h1 className="text-3xl font-display font-bold text-stone-800">
            {t('welcomeBack')} 👰🤵
          </h1>
          <p className="text-stone-500 mt-1">
            {t('overviewSubtitle')}
          </p>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 bg-sage-50 rounded-full ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Calendar className="w-4 h-4 text-sage-600" />
          <span className="text-sm font-medium text-sage-700">
            {new Date(wedding.weddingDate).toLocaleDateString(isRTL ? 'he-IL' : 'en-US', { 
              month: 'short', 
              day: 'numeric', 
              year: 'numeric' 
            })}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={CheckCircle2}
          label={t('tasksCompleted')}
          value={`${completedTasks}/${totalTasks}`}
          subValue={`${Math.round((completedTasks/totalTasks)*100)}% ${t('done')}`}
          color="text-sage-600"
          bgColor="bg-sage-50"
        />
        <StatCard 
          icon={Users}
          label={t('guestsConfirmed')}
          value={confirmedGuests}
          subValue={`+${plusOnes} ${t('plusOnes')}`}
          color="text-blush-600"
          bgColor="bg-blush-50"
        />
        <StatCard 
          icon={DollarSign}
          label={t('budgetSpent')}
          value={`₪${totalSpent.toLocaleString()}`}
          subValue={`${t('of')} ₪${totalBudget.toLocaleString()}`}
          color="text-champagne-700"
          bgColor="bg-champagne-50"
        />
        <StatCard 
          icon={AlertCircle}
          label={t('pendingRsvps')}
          value={pendingRsvps}
          subValue={overdueTasks > 0 ? `${overdueTasks} ${t('overdueTasks')}` : t('allOnTrack')}
          color="text-orange-600"
          bgColor="bg-orange-50"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Tasks */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-100 p-6">
          <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <h2 className={`text-lg font-semibold text-stone-800 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Clock className="w-5 h-5 text-sage-600" />
              {t('upcomingTasks')}
            </h2>
            <a href="/tasks" className="text-sm text-sage-600 hover:text-sage-700 font-medium">
              {t('viewAll')} →
            </a>
          </div>
          
          <div className="space-y-3">
            {upcomingTasks.map(task => {
              const isOverdue = new Date(task.dueDate) < new Date()
              const isUrgent = task.priority === 'high'
              
              return (
                <div 
                  key={task.id}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${isRTL ? 'flex-row-reverse' : ''} ${
                    isOverdue 
                      ? 'border-red-200 bg-red-50' 
                      : 'border-stone-100 hover:border-sage-200 hover:bg-sage-50/30'
                  }`}
                >
                  <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-2 h-2 rounded-full ${
                      isUrgent ? 'bg-red-500' : task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`} />
                    <div className={isRTL ? 'text-right' : ''}>
                      <p className="font-medium text-stone-700">{task.title}</p>
                      <p className="text-sm text-stone-400">{task.category}</p>
                    </div>
                  </div>
                  <div className={isRTL ? 'text-left' : 'text-right'}>
                    <p className={`text-sm font-medium ${isOverdue ? 'text-red-600' : 'text-stone-600'}`}>
                      {new Date(task.dueDate).toLocaleDateString(isRTL ? 'he-IL' : 'en-US', { month: 'short', day: 'numeric' })}
                    </p>
                    {isOverdue && <p className="text-xs text-red-500">{t('overdue')}</p>}
                  </div>
                </div>
              )
            })}
            
            {upcomingTasks.length === 0 && (
              <div className="text-center py-8 text-stone-400">
                <Heart className="w-8 h-8 mx-auto mb-2" />
                <p>{t('allCaughtUp')} 🎉</p>
              </div>
            )}
          </div>
        </div>

        {/* Progress by Category */}
        <div className="bg-white rounded-2xl border border-stone-100 p-6">
          <h2 className={`text-lg font-semibold text-stone-800 flex items-center gap-2 mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <TrendingUp className="w-5 h-5 text-sage-600" />
            {t('progressByCategory')}
          </h2>
          
          <div className="space-y-4">
            {Object.entries(tasksByCategory).slice(0, 6).map(([category, data]) => {
              const percentage = Math.round((data.completed / data.total) * 100)
              return (
                <div key={category}>
                  <div className={`flex items-center justify-between text-sm mb-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="text-stone-600">{category}</span>
                    <span className="text-stone-400">{data.completed}/{data.total}</span>
                  </div>
                  <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r from-sage-400 to-sage-500 rounded-full transition-all duration-500 ${isRTL ? 'float-right' : ''}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Budget Overview */}
      <div className="bg-white rounded-2xl border border-stone-100 p-6">
        <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <h2 className={`text-lg font-semibold text-stone-800 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <DollarSign className="w-5 h-5 text-sage-600" />
            {t('budgetOverview')}
          </h2>
          <a href="/budget" className="text-sm text-sage-600 hover:text-sage-700 font-medium">
            {t('viewAll')} →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center p-4 bg-stone-50 rounded-xl">
            <p className="text-sm text-stone-500 mb-1">{t('totalBudget')}</p>
            <p className="text-2xl font-display font-bold text-stone-800">₪{totalBudget.toLocaleString()}</p>
          </div>
          <div className="text-center p-4 bg-sage-50 rounded-xl">
            <p className="text-sm text-stone-500 mb-1">{t('amountPaid')}</p>
            <p className="text-2xl font-display font-bold text-sage-700">₪{totalSpent.toLocaleString()}</p>
          </div>
          <div className="text-center p-4 bg-blush-50 rounded-xl">
            <p className="text-sm text-stone-500 mb-1">{t('remaining')}</p>
            <p className="text-2xl font-display font-bold text-blush-700">₪{(totalBudget - totalSpent).toLocaleString()}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className={`flex items-center justify-between text-sm mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <span className="text-stone-600">{t('budgetUsed')}</span>
            <span className="text-stone-400">{Math.round((totalSpent/totalBudget)*100)}%</span>
          </div>
          <div className="h-4 bg-stone-100 rounded-full overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r from-sage-400 via-sage-500 to-sage-600 rounded-full transition-all duration-500 ${isRTL ? 'float-right' : ''}`}
              style={{ width: `${Math.min((totalSpent/totalBudget)*100, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
