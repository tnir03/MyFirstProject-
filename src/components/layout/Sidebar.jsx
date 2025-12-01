import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  CheckSquare, 
  Users, 
  Grid3X3,
  DollarSign, 
  Building2, 
  BarChart3,
  Heart,
  Edit3,
  Check,
  X
} from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import LanguagePicker from '../ui/LanguagePicker'

export default function Sidebar({ wedding, onUpdateWedding }) {
  const { t, isRTL } = useLanguage()
  const [isEditingDate, setIsEditingDate] = useState(false)
  const [newDate, setNewDate] = useState(wedding.weddingDate)
  
  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, labelKey: 'dashboard' },
    { path: '/tasks', icon: CheckSquare, labelKey: 'tasks' },
    { path: '/guests', icon: Users, labelKey: 'guestList' },
    { path: '/seating', icon: Grid3X3, labelKey: 'seating' },
    { path: '/budget', icon: DollarSign, labelKey: 'budget' },
    { path: '/suppliers', icon: Building2, labelKey: 'suppliers' },
    { path: '/analysis', icon: BarChart3, labelKey: 'analysis' },
  ]

  // Calculate days until wedding
  const weddingDate = new Date(wedding.weddingDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  weddingDate.setHours(0, 0, 0, 0)
  const daysUntil = Math.ceil((weddingDate - today) / (1000 * 60 * 60 * 24))

  const handleSaveDate = () => {
    if (onUpdateWedding && newDate) {
      onUpdateWedding({ weddingDate: newDate })
    }
    setIsEditingDate(false)
  }

  const handleCancelEdit = () => {
    setNewDate(wedding.weddingDate)
    setIsEditingDate(false)
  }

  return (
    <aside className={`fixed ${isRTL ? 'right-0' : 'left-0'} top-0 h-screen w-64 bg-white border-${isRTL ? 'l' : 'r'} border-stone-200 flex flex-col`}>
      {/* Logo / Title */}
      <div className="p-6 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-400 to-sage-600 flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" fill="white" />
          </div>
          <div>
            <h1 className="font-display text-lg font-semibold text-stone-800">
              Best Wedding Planner
            </h1>
            <p className="text-xs text-stone-500">{t('weddingPlanner')}</p>
          </div>
        </div>
      </div>

      {/* Countdown */}
      <div className="px-6 py-4 border-b border-stone-100">
        <div className="bg-gradient-to-r from-sage-50 to-blush-50 rounded-xl p-4 text-center relative group">
          {!isEditingDate ? (
            <>
              <p className="text-xs uppercase tracking-wider text-stone-500 mb-1">{t('daysUntil')}</p>
              <p className={`font-display text-3xl font-bold ${daysUntil < 0 ? 'text-red-500' : 'text-sage-600'}`}>
                {daysUntil}
              </p>
              <p className="text-xs text-stone-500 mt-1">
                {new Date(wedding.weddingDate).toLocaleDateString(isRTL ? 'he-IL' : 'en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </p>
              
              {/* Edit button */}
              <button
                onClick={() => setIsEditingDate(true)}
                className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/80 text-stone-400 hover:text-sage-600 hover:bg-white opacity-0 group-hover:opacity-100 transition-all shadow-sm"
                title="Edit date"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wider text-stone-500">{t('daysUntil')}</p>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500 bg-white"
                autoFocus
              />
              <div className="flex gap-2 justify-center">
                <button
                  onClick={handleCancelEdit}
                  className="p-1.5 rounded-lg bg-stone-100 text-stone-500 hover:bg-stone-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <button
                  onClick={handleSaveDate}
                  className="p-1.5 rounded-lg bg-sage-500 text-white hover:bg-sage-600 transition-colors"
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map(({ path, icon: Icon, labelKey }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-sage-50 text-sage-700 font-medium'
                      : 'text-stone-600 hover:bg-stone-50 hover:text-stone-800'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{t(labelKey)}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Language Picker */}
      <div className="px-4 py-2 border-t border-stone-100">
        <LanguagePicker />
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-stone-100">
        <p className="text-xs text-stone-400 text-center">
          {t('madeWithLove')}
        </p>
      </div>
    </aside>
  )
}
