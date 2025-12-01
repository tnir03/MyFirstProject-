import { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter,
  UserCheck,
  UserX,
  Clock,
  Trash2,
  Edit,
  X,
  Users
} from 'lucide-react'
import { mealOptions, relationshipTypes } from '../data/mockData'
import { useLanguage } from '../context/LanguageContext'

export default function Guests({ guests, onAdd, onUpdate, onDelete }) {
  const { t, isRTL } = useLanguage()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingGuest, setEditingGuest] = useState(null)
  const [newGuest, setNewGuest] = useState({
    name: '',
    relationship: 'Family Friend',
    rsvpStatus: 'pending',
    mealPreference: '',
    dietaryRestrictions: '',
    address: '',
    plusOne: '',
    tableAssignment: null,
    arrived: false,
    giftAmount: 0
  })

  // Filter guests
  const filteredGuests = guests.filter(guest => {
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guest.relationship.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || guest.rsvpStatus === statusFilter
    return matchesSearch && matchesStatus
  })

  // Stats
  const stats = {
    total: guests.length,
    confirmed: guests.filter(g => g.rsvpStatus === 'confirmed').length,
    declined: guests.filter(g => g.rsvpStatus === 'declined').length,
    pending: guests.filter(g => g.rsvpStatus === 'pending').length,
    plusOnes: guests.filter(g => g.plusOne).length
  }

  const handleSaveGuest = () => {
    if (editingGuest) {
      onUpdate(editingGuest.id, newGuest)
      setEditingGuest(null)
    } else if (newGuest.name) {
      onAdd(newGuest)
    }
    setNewGuest({
      name: '',
      relationship: 'Family Friend',
      rsvpStatus: 'pending',
      mealPreference: '',
      dietaryRestrictions: '',
      address: '',
      plusOne: '',
      tableAssignment: null,
      arrived: false,
      giftAmount: 0
    })
    setShowAddModal(false)
  }

  const handleEditGuest = (guest) => {
    setEditingGuest(guest)
    setNewGuest({ ...guest })
    setShowAddModal(true)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return <UserCheck className="w-4 h-4 text-green-600" />
      case 'declined': return <UserX className="w-4 h-4 text-red-600" />
      default: return <Clock className="w-4 h-4 text-yellow-600" />
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-700'
      case 'declined': return 'bg-red-100 text-red-700'
      default: return 'bg-yellow-100 text-yellow-700'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'confirmed': return t('confirmed')
      case 'declined': return t('declined')
      default: return t('pending')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : ''}>
          <h1 className="text-3xl font-display font-bold text-stone-800">{t('guestList')}</h1>
          <p className="text-stone-500 mt-1">{t('manageGuests')}</p>
        </div>
        <button
          onClick={() => { setEditingGuest(null); setShowAddModal(true) }}
          className={`flex items-center gap-2 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
        >
          <Plus className="w-5 h-5" />
          {t('addGuest')}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-4 border border-stone-100 text-center">
          <p className="text-2xl font-bold text-stone-800">{stats.total}</p>
          <p className="text-sm text-stone-500">{t('totalGuests')}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-100 text-center">
          <p className="text-2xl font-bold text-green-600">{stats.confirmed}</p>
          <p className="text-sm text-stone-500">{t('confirmed')}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-100 text-center">
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
          <p className="text-sm text-stone-500">{t('pending')}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-100 text-center">
          <p className="text-2xl font-bold text-red-600">{stats.declined}</p>
          <p className="text-sm text-stone-500">{t('declined')}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-100 text-center">
          <p className="text-2xl font-bold text-blush-600">{stats.plusOnes}</p>
          <p className="text-sm text-stone-500">{t('plusOnes')}</p>
        </div>
      </div>

      {/* Filters */}
      <div className={`bg-white rounded-xl p-4 border border-stone-100 flex gap-4 items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className="relative flex-1">
          <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400`} />
          <input
            type="text"
            placeholder={t('searchGuests')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500`}
            dir={isRTL ? 'rtl' : 'ltr'}
          />
        </div>
        
        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Filter className="w-4 h-4 text-stone-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
          >
            <option value="all">{t('allStatus')}</option>
            <option value="confirmed">{t('confirmed')}</option>
            <option value="pending">{t('pending')}</option>
            <option value="declined">{t('declined')}</option>
          </select>
        </div>
      </div>

      {/* Guest Table */}
      <div className="bg-white rounded-xl border border-stone-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className={`px-6 py-4 text-sm font-semibold text-stone-600 ${isRTL ? 'text-right' : 'text-left'}`}>{t('guest')}</th>
                <th className={`px-6 py-4 text-sm font-semibold text-stone-600 ${isRTL ? 'text-right' : 'text-left'}`}>{t('relationship')}</th>
                <th className={`px-6 py-4 text-sm font-semibold text-stone-600 ${isRTL ? 'text-right' : 'text-left'}`}>{t('rsvp')}</th>
                <th className={`px-6 py-4 text-sm font-semibold text-stone-600 ${isRTL ? 'text-right' : 'text-left'}`}>{t('meal')}</th>
                <th className={`px-6 py-4 text-sm font-semibold text-stone-600 ${isRTL ? 'text-right' : 'text-left'}`}>{t('plusOne')}</th>
                <th className={`px-6 py-4 text-sm font-semibold text-stone-600 ${isRTL ? 'text-right' : 'text-left'}`}>{t('table')}</th>
                <th className={`px-6 py-4 text-sm font-semibold text-stone-600 ${isRTL ? 'text-left' : 'text-right'}`}>{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredGuests.map(guest => (
                <tr key={guest.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center">
                        <span className="text-sage-700 font-medium">
                          {guest.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className={isRTL ? 'text-right' : ''}>
                        <p className="font-medium text-stone-800">{guest.name}</p>
                        {guest.dietaryRestrictions && (
                          <p className="text-xs text-orange-600">{guest.dietaryRestrictions}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className={`px-6 py-4 text-stone-600 ${isRTL ? 'text-right' : ''}`}>{guest.relationship}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(guest.rsvpStatus)} ${isRTL ? 'flex-row-reverse' : ''}`}>
                      {getStatusIcon(guest.rsvpStatus)}
                      {getStatusLabel(guest.rsvpStatus)}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-stone-600 capitalize ${isRTL ? 'text-right' : ''}`}>{guest.mealPreference || '-'}</td>
                  <td className="px-6 py-4">
                    {guest.plusOne ? (
                      <div className={`flex items-center gap-1 text-stone-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <Users className="w-4 h-4" />
                        {guest.plusOne}
                      </div>
                    ) : (
                      <span className="text-stone-400">-</span>
                    )}
                  </td>
                  <td className={`px-6 py-4 text-stone-600 ${isRTL ? 'text-right' : ''}`}>
                    {guest.tableAssignment ? `${t('table')} ${guest.tableAssignment}` : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center gap-2 ${isRTL ? 'justify-start' : 'justify-end'}`}>
                      <button
                        onClick={() => handleEditGuest(guest)}
                        className="p-2 text-stone-400 hover:text-sage-600 hover:bg-sage-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(guest.id)}
                        className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredGuests.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-stone-400">{t('noGuestsFound')}</p>
          </div>
        )}
      </div>

      {/* Add/Edit Guest Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <h2 className="text-xl font-display font-bold text-stone-800">
                {editingGuest ? t('editGuest') : t('addNewGuest')}
              </h2>
              <button
                onClick={() => { setShowAddModal(false); setEditingGuest(null) }}
                className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('fullName')} *</label>
                <input
                  type="text"
                  value={newGuest.name}
                  onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder={t('enterGuestName')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('relationship')}</label>
                <select
                  value={newGuest.relationship}
                  onChange={(e) => setNewGuest({ ...newGuest, relationship: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                >
                  {relationshipTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('rsvpStatus')}</label>
                <select
                  value={newGuest.rsvpStatus}
                  onChange={(e) => setNewGuest({ ...newGuest, rsvpStatus: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                >
                  <option value="pending">{t('pending')}</option>
                  <option value="confirmed">{t('confirmed')}</option>
                  <option value="declined">{t('declined')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('mealPreference')}</label>
                <select
                  value={newGuest.mealPreference}
                  onChange={(e) => setNewGuest({ ...newGuest, mealPreference: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                >
                  <option value="">{t('selectMeal')}</option>
                  {mealOptions.map(meal => (
                    <option key={meal} value={meal}>{meal}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('plusOne')}</label>
                <input
                  type="text"
                  value={newGuest.plusOne || ''}
                  onChange={(e) => setNewGuest({ ...newGuest, plusOne: e.target.value || null })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder={t('plusOneName')}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('dietaryRestrictions')}</label>
                <input
                  type="text"
                  value={newGuest.dietaryRestrictions}
                  onChange={(e) => setNewGuest({ ...newGuest, dietaryRestrictions: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder={t('dietaryPlaceholder')}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('address')}</label>
                <input
                  type="text"
                  value={newGuest.address}
                  onChange={(e) => setNewGuest({ ...newGuest, address: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder={t('addressPlaceholder')}
                />
              </div>
            </div>

            <div className={`flex gap-3 mt-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={() => { setShowAddModal(false); setEditingGuest(null) }}
                className="flex-1 px-4 py-2 border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleSaveGuest}
                className="flex-1 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors"
              >
                {editingGuest ? t('saveChanges') : t('addGuest')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
