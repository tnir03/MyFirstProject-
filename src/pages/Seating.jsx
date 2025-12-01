import { useState } from 'react'
import { Users, GripVertical, User, Settings, Plus, Trash2, X, Check, Edit3 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Seating({ guests, tables, onAssignSeat, onUpdateTable, onAddTable, onDeleteTable }) {
  const { t, isRTL } = useLanguage()
  const [draggedGuest, setDraggedGuest] = useState(null)
  const [showTableSettings, setShowTableSettings] = useState(false)
  const [editingTable, setEditingTable] = useState(null)
  const [newTableName, setNewTableName] = useState('')
  const [newTableCapacity, setNewTableCapacity] = useState(8)

  // Get confirmed guests
  const confirmedGuests = guests.filter(g => g.rsvpStatus === 'confirmed')
  
  // Get guests for each table
  const getTableGuests = (tableId) => {
    return confirmedGuests.filter(g => g.tableAssignment === tableId)
  }

  // Get unassigned guests
  const unassignedGuests = confirmedGuests.filter(g => !g.tableAssignment)

  const handleDragStart = (e, guest) => {
    setDraggedGuest(guest)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, tableId) => {
    e.preventDefault()
    if (draggedGuest) {
      onAssignSeat(draggedGuest.id, tableId)
      setDraggedGuest(null)
    }
  }

  const handleRemoveFromTable = (guestId) => {
    onAssignSeat(guestId, null)
  }

  // Table management
  const handleEditTable = (table) => {
    setEditingTable({ ...table })
  }

  const handleSaveTable = () => {
    if (editingTable && onUpdateTable) {
      onUpdateTable(editingTable.id, {
        name: editingTable.name,
        capacity: editingTable.capacity
      })
      setEditingTable(null)
    }
  }

  const handleAddNewTable = () => {
    if (newTableName && onAddTable) {
      onAddTable({
        name: newTableName,
        capacity: newTableCapacity,
        shape: 'round'
      })
      setNewTableName('')
      setNewTableCapacity(8)
    }
  }

  const handleDeleteTable = (tableId) => {
    // First, unassign all guests from this table
    const tableGuests = getTableGuests(tableId)
    tableGuests.forEach(guest => {
      onAssignSeat(guest.id, null)
    })
    // Then delete the table
    if (onDeleteTable) {
      onDeleteTable(tableId)
    }
  }

  // Calculate stats
  const totalSeated = confirmedGuests.filter(g => g.tableAssignment).length
  const displayTables = tables.filter(t => t.id !== 7) // Filter out the "Unassigned" virtual table

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : ''}>
          <h1 className="text-3xl font-display font-bold text-stone-800">{t('seatingArrangements')}</h1>
          <p className="text-stone-500 mt-1">{t('dragDropGuests')}</p>
        </div>
        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className="bg-white px-4 py-2 rounded-lg border border-stone-200">
            <span className="text-sm text-stone-500">{t('seated')}: </span>
            <span className="font-semibold text-sage-600">{totalSeated}</span>
            <span className="text-stone-400"> / {confirmedGuests.length}</span>
          </div>
          <button
            onClick={() => setShowTableSettings(true)}
            className={`flex items-center gap-2 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <Settings className="w-4 h-4" />
            {isRTL ? 'הגדרות שולחנות' : 'Table Settings'}
          </button>
        </div>
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-4 gap-6 ${isRTL ? 'direction-rtl' : ''}`}>
        {/* Unassigned Guests */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-stone-100 sticky top-4">
            <div className={`px-4 py-3 border-b border-stone-100 bg-stone-50 rounded-t-xl ${isRTL ? 'text-right' : ''}`}>
              <h2 className={`font-semibold text-stone-700 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Users className="w-4 h-4" />
                {t('unassigned')} ({unassignedGuests.length})
              </h2>
            </div>
            <div 
              className="p-2 max-h-[600px] overflow-y-auto"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, null)}
            >
              {unassignedGuests.length > 0 ? (
                <div className="space-y-1">
                  {unassignedGuests.map(guest => (
                    <div
                      key={guest.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, guest)}
                      className={`flex items-center gap-2 px-3 py-2 bg-stone-50 hover:bg-sage-50 rounded-lg cursor-grab active:cursor-grabbing transition-colors border border-transparent hover:border-sage-200 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <GripVertical className="w-4 h-4 text-stone-400" />
                      <div className="w-8 h-8 rounded-full bg-sage-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-medium text-sage-700">
                          {guest.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className={`min-w-0 flex-1 ${isRTL ? 'text-right' : ''}`}>
                        <p className="text-sm font-medium text-stone-700 truncate">{guest.name}</p>
                        {guest.plusOne && (
                          <p className="text-xs text-stone-400 truncate">+1: {guest.plusOne}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-stone-400 text-sm">
                  {t('allGuestsAssigned')} 🎉
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tables Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {displayTables.map(table => {
              const tableGuests = getTableGuests(table.id)
              const isFull = tableGuests.length >= table.capacity
              
              return (
                <div
                  key={table.id}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, table.id)}
                  className={`bg-white rounded-xl border-2 transition-all ${
                    draggedGuest && !isFull
                      ? 'border-sage-300 border-dashed bg-sage-50/50'
                      : 'border-stone-100'
                  }`}
                >
                  {/* Table Header */}
                  <div className={`px-4 py-3 border-b border-stone-100 flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={isRTL ? 'text-right' : ''}>
                      <h3 className="font-semibold text-stone-700">{table.name}</h3>
                      <p className="text-xs text-stone-400">
                        {tableGuests.length} / {table.capacity} {t('seats')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditTable(table)}
                        className="p-1.5 text-stone-400 hover:text-sage-600 hover:bg-sage-50 rounded-lg transition-colors"
                        title={isRTL ? 'ערוך שולחן' : 'Edit table'}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {/* Table Shape Indicator */}
                      <div className={`w-10 h-10 rounded-full border-2 border-stone-200 flex items-center justify-center ${
                        isFull ? 'bg-sage-100 border-sage-300' : 'bg-stone-50'
                      }`}>
                        <span className="text-xs font-bold text-stone-500">{table.id}</span>
                      </div>
                    </div>
                  </div>

                  {/* Seated Guests */}
                  <div className="p-3 min-h-[150px]">
                    {tableGuests.length > 0 ? (
                      <div className="space-y-1">
                        {tableGuests.map(guest => (
                          <div
                            key={guest.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, guest)}
                            className={`flex items-center gap-2 px-2 py-1.5 bg-sage-50 hover:bg-sage-100 rounded-lg cursor-grab active:cursor-grabbing group ${isRTL ? 'flex-row-reverse' : ''}`}
                          >
                            <GripVertical className="w-3 h-3 text-stone-400" />
                            <User className="w-4 h-4 text-sage-600" />
                            <span className={`text-sm text-stone-700 flex-1 truncate ${isRTL ? 'text-right' : ''}`}>{guest.name}</span>
                            <button
                              onClick={() => handleRemoveFromTable(guest.id)}
                              className="opacity-0 group-hover:opacity-100 text-xs text-red-500 hover:text-red-700 transition-opacity"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                        {tableGuests.filter(g => g.plusOne).map(guest => (
                          <div
                            key={`${guest.id}-plusone`}
                            className={`flex items-center gap-2 px-2 py-1.5 bg-blush-50 rounded-lg ${isRTL ? 'flex-row-reverse mr-4' : 'ml-4'}`}
                          >
                            <User className="w-4 h-4 text-blush-500" />
                            <span className={`text-sm text-stone-600 truncate ${isRTL ? 'text-right' : ''}`}>{guest.plusOne}</span>
                            <span className="text-xs text-blush-400">(+1)</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center text-stone-300 text-sm">
                        {t('dropGuestsHere')}
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="px-3 pb-3">
                    <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${
                          isFull ? 'bg-sage-500' : 'bg-sage-300'
                        } ${isRTL ? 'float-right' : ''}`}
                        style={{ width: `${(tableGuests.length / table.capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Add Table Card */}
            <button
              onClick={() => setShowTableSettings(true)}
              className="bg-white rounded-xl border-2 border-dashed border-stone-200 hover:border-sage-300 hover:bg-sage-50/30 transition-all min-h-[200px] flex flex-col items-center justify-center gap-2 text-stone-400 hover:text-sage-600"
            >
              <Plus className="w-8 h-8" />
              <span className="font-medium">{isRTL ? 'הוסף שולחן' : 'Add Table'}</span>
            </button>
          </div>

          {/* Legend */}
          <div className="mt-6 bg-white rounded-xl border border-stone-100 p-4">
            <h3 className={`text-sm font-semibold text-stone-700 mb-3 ${isRTL ? 'text-right' : ''}`}>{t('tips')}</h3>
            <ul className={`text-sm text-stone-500 space-y-1 ${isRTL ? 'text-right' : ''}`}>
              <li>• {t('tipDrag')}</li>
              <li>• {t('tipReassign')}</li>
              <li>• {t('tipPlusOnes')}</li>
              <li>• {t('tipRemove')}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Table Settings Modal */}
      {showTableSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <h2 className="text-xl font-display font-bold text-stone-800">
                {isRTL ? 'הגדרות שולחנות' : 'Table Settings'}
              </h2>
              <button
                onClick={() => setShowTableSettings(false)}
                className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Add New Table */}
            <div className="mb-6 p-4 bg-sage-50 rounded-xl">
              <h3 className="font-semibold text-stone-700 mb-3">
                {isRTL ? 'הוסף שולחן חדש' : 'Add New Table'}
              </h3>
              <div className={`flex gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <input
                  type="text"
                  value={newTableName}
                  onChange={(e) => setNewTableName(e.target.value)}
                  placeholder={isRTL ? 'שם השולחן' : 'Table name'}
                  className="flex-1 px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                />
                <div className="flex items-center gap-2">
                  <label className="text-sm text-stone-600 whitespace-nowrap">
                    {isRTL ? 'מקומות:' : 'Seats:'}
                  </label>
                  <input
                    type="number"
                    value={newTableCapacity}
                    onChange={(e) => setNewTableCapacity(parseInt(e.target.value) || 8)}
                    min="1"
                    max="20"
                    className="w-20 px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500 text-center"
                  />
                </div>
                <button
                  onClick={handleAddNewTable}
                  disabled={!newTableName}
                  className={`flex items-center gap-2 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <Plus className="w-4 h-4" />
                  {isRTL ? 'הוסף' : 'Add'}
                </button>
              </div>
            </div>

            {/* Existing Tables */}
            <div className="space-y-3">
              <h3 className="font-semibold text-stone-700">
                {isRTL ? 'שולחנות קיימים' : 'Existing Tables'}
              </h3>
              {displayTables.map(table => {
                const tableGuests = getTableGuests(table.id)
                const isEditing = editingTable?.id === table.id
                
                return (
                  <div
                    key={table.id}
                    className={`p-4 border rounded-xl transition-all ${
                      isEditing ? 'border-sage-300 bg-sage-50' : 'border-stone-200 bg-white'
                    }`}
                  >
                    {isEditing ? (
                      <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <input
                          type="text"
                          value={editingTable.name}
                          onChange={(e) => setEditingTable({ ...editingTable, name: e.target.value })}
                          className="flex-1 px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                        />
                        <div className="flex items-center gap-2">
                          <label className="text-sm text-stone-600 whitespace-nowrap">
                            {isRTL ? 'מקומות:' : 'Seats:'}
                          </label>
                          <input
                            type="number"
                            value={editingTable.capacity}
                            onChange={(e) => setEditingTable({ ...editingTable, capacity: parseInt(e.target.value) || 8 })}
                            min="1"
                            max="20"
                            className="w-20 px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500 text-center"
                          />
                        </div>
                        <button
                          onClick={handleSaveTable}
                          className="p-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingTable(null)}
                          className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center">
                            <span className="text-sm font-bold text-sage-700">{table.id}</span>
                          </div>
                          <div className={isRTL ? 'text-right' : ''}>
                            <p className="font-medium text-stone-700">{table.name}</p>
                            <p className="text-sm text-stone-400">
                              {tableGuests.length} / {table.capacity} {isRTL ? 'מקומות תפוסים' : 'seats occupied'}
                            </p>
                          </div>
                        </div>
                        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <button
                            onClick={() => handleEditTable(table)}
                            className="p-2 text-stone-400 hover:text-sage-600 hover:bg-sage-50 rounded-lg transition-colors"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteTable(table.id)}
                            className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className={`mt-6 pt-4 border-t border-stone-100 ${isRTL ? 'text-left' : 'text-right'}`}>
              <button
                onClick={() => setShowTableSettings(false)}
                className="px-6 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors"
              >
                {isRTL ? 'סיום' : 'Done'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Single Table Modal (Quick Edit) */}
      {editingTable && !showTableSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <h2 className="text-xl font-display font-bold text-stone-800">
                {isRTL ? 'עריכת שולחן' : 'Edit Table'}
              </h2>
              <button
                onClick={() => setEditingTable(null)}
                className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  {isRTL ? 'שם השולחן' : 'Table Name'}
                </label>
                <input
                  type="text"
                  value={editingTable.name}
                  onChange={(e) => setEditingTable({ ...editingTable, name: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  {isRTL ? 'מספר מקומות' : 'Number of Seats'}
                </label>
                <input
                  type="number"
                  value={editingTable.capacity}
                  onChange={(e) => setEditingTable({ ...editingTable, capacity: parseInt(e.target.value) || 8 })}
                  min="1"
                  max="20"
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                />
              </div>
            </div>

            <div className={`flex gap-3 mt-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={() => setEditingTable(null)}
                className="flex-1 px-4 py-2 border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleSaveTable}
                className="flex-1 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors"
              >
                {t('saveChanges')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
