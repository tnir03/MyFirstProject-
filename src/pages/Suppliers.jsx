import { useState, useRef, useEffect } from 'react'
import { 
  Plus, 
  Search, 
  Phone, 
  Mail, 
  Globe, 
  DollarSign,
  Calendar,
  CreditCard,
  Edit,
  Trash2,
  X,
  ChevronDown,
  ChevronUp,
  Check,
  ExternalLink,
  MapPin
} from 'lucide-react'
import { supplierTypes } from '../data/mockData'
import { useLanguage } from '../context/LanguageContext'

// Suggested vendors by category (for demo/prototype)
const vendorSuggestions = {
  Venue: [
    { name: "The Garden Estate", location: "Boston, MA" },
    { name: "Oceanview Resort", location: "Cape Cod, MA" },
    { name: "Historic Manor House", location: "Cambridge, MA" },
    { name: "Rooftop Gardens", location: "Boston, MA" },
    { name: "Vineyard Wedding Venue", location: "Napa Valley, CA" },
  ],
  Catering: [
    { name: "Savory Delights Catering", location: "Boston, MA" },
    { name: "Elite Cuisine Events", location: "Cambridge, MA" },
    { name: "Farm to Table Catering", location: "Newton, MA" },
    { name: "Mediterranean Feasts", location: "Brookline, MA" },
  ],
  Photography: [
    { name: "Lens & Light Photography", location: "Boston, MA" },
    { name: "Moments Captured Studio", location: "Cambridge, MA" },
    { name: "Timeless Wedding Photos", location: "Somerville, MA" },
    { name: "Artistic Vision Photography", location: "Newton, MA" },
  ],
  Flowers: [
    { name: "Petal Perfect Florals", location: "Boston, MA" },
    { name: "Blooming Elegance", location: "Cambridge, MA" },
    { name: "Garden Rose Florist", location: "Brookline, MA" },
    { name: "Wild Flower Studio", location: "Somerville, MA" },
  ],
  Entertainment: [
    { name: "Groove Masters DJ", location: "Boston, MA" },
    { name: "Live Wedding Band Co.", location: "Cambridge, MA" },
    { name: "String Quartet Ensemble", location: "Newton, MA" },
    { name: "Party Time Entertainment", location: "Brookline, MA" },
  ],
  Cake: [
    { name: "Sweet Celebrations Bakery", location: "Boston, MA" },
    { name: "Artisan Wedding Cakes", location: "Cambridge, MA" },
    { name: "Sugar & Spice Bakery", location: "Somerville, MA" },
    { name: "The Cake Studio", location: "Newton, MA" },
  ],
  Transportation: [
    { name: "Luxe Limousine", location: "Boston, MA" },
    { name: "Classic Car Rentals", location: "Cambridge, MA" },
    { name: "Elite Shuttle Services", location: "Brookline, MA" },
    { name: "Vintage Wedding Cars", location: "Newton, MA" },
  ],
  'Hair & Makeup': [
    { name: "Bridal Beauty Studio", location: "Boston, MA" },
    { name: "Glamour Artists", location: "Cambridge, MA" },
    { name: "Wedding Day Beauty", location: "Brookline, MA" },
    { name: "Style & Grace Salon", location: "Newton, MA" },
  ],
}

export default function Suppliers({ suppliers, onAdd, onUpdate, onDelete, onAddPayment }) {
  const { t, isRTL } = useLanguage()
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [expandedSupplier, setExpandedSupplier] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(null)
  const [editingSupplier, setEditingSupplier] = useState(null)
  
  // Vendor search states
  const [vendorSearch, setVendorSearch] = useState('')
  const [showVendorDropdown, setShowVendorDropdown] = useState(false)
  const [selectedVendorType, setSelectedVendorType] = useState('Venue')
  const searchInputRef = useRef(null)
  const dropdownRef = useRef(null)
  
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    type: 'Venue',
    contactPerson: '',
    phone: '',
    email: '',
    website: '',
    status: 'contacted',
    quotedPrice: 0,
    notes: ''
  })

  const [newPayment, setNewPayment] = useState({
    amount: '',
    date: '',
    method: 'Credit Card',
    description: ''
  })

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowVendorDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Get suggestions based on selected type and search query
  const getFilteredSuggestions = () => {
    const suggestions = vendorSuggestions[selectedVendorType] || []
    if (!vendorSearch) return suggestions
    return suggestions.filter(v => 
      v.name.toLowerCase().includes(vendorSearch.toLowerCase()) ||
      v.location.toLowerCase().includes(vendorSearch.toLowerCase())
    )
  }

  // Open Google search for vendor
  const searchGoogleForVendor = (query) => {
    const searchTerm = query || `${selectedVendorType} wedding vendor near me`
    const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(searchTerm)}`
    window.open(googleUrl, '_blank')
  }

  // Open Google Maps search for vendor
  const searchGoogleMapsForVendor = (query) => {
    const searchTerm = query || `${selectedVendorType} wedding vendor`
    const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(searchTerm)}`
    window.open(mapsUrl, '_blank')
  }

  // Select a vendor from suggestions
  const selectVendorSuggestion = (vendor) => {
    setNewSupplier(prev => ({
      ...prev,
      name: vendor.name,
      type: selectedVendorType
    }))
    setVendorSearch(vendor.name)
    setShowVendorDropdown(false)
  }

  // Filter suppliers
  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      supplier.contactPerson.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === 'all' || supplier.type === typeFilter
    return matchesSearch && matchesType
  })

  const handleSaveSupplier = () => {
    if (editingSupplier) {
      onUpdate(editingSupplier.id, newSupplier)
      setEditingSupplier(null)
    } else if (newSupplier.name) {
      onAdd(newSupplier)
    }
    setNewSupplier({
      name: '',
      type: 'Venue',
      contactPerson: '',
      phone: '',
      email: '',
      website: '',
      status: 'contacted',
      quotedPrice: 0,
      notes: ''
    })
    setVendorSearch('')
    setShowAddModal(false)
  }

  const handleAddPayment = () => {
    if (showPaymentModal && newPayment.amount && newPayment.date) {
      onAddPayment(showPaymentModal, {
        ...newPayment,
        amount: parseFloat(newPayment.amount)
      })
      setNewPayment({ amount: '', date: '', method: 'Credit Card', description: '' })
      setShowPaymentModal(null)
    }
  }

  const handleEditSupplier = (supplier) => {
    setEditingSupplier(supplier)
    setNewSupplier({ ...supplier })
    setVendorSearch(supplier.name)
    setSelectedVendorType(supplier.type)
    setShowAddModal(true)
  }

  const handleOpenAddModal = () => {
    setEditingSupplier(null)
    setNewSupplier({
      name: '',
      type: 'Venue',
      contactPerson: '',
      phone: '',
      email: '',
      website: '',
      status: 'contacted',
      quotedPrice: 0,
      notes: ''
    })
    setVendorSearch('')
    setSelectedVendorType('Venue')
    setShowAddModal(true)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'booked': return 'bg-green-100 text-green-700'
      case 'contacted': return 'bg-yellow-100 text-yellow-700'
      case 'rejected': return 'bg-red-100 text-red-700'
      default: return 'bg-stone-100 text-stone-700'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'booked': return t('booked')
      case 'contacted': return t('contacted')
      case 'rejected': return t('rejected')
      default: return status
    }
  }

  const getTotalPaid = (supplier) => {
    return supplier.payments.reduce((sum, p) => sum + p.amount, 0)
  }

  const getRemainingBalance = (supplier) => {
    return supplier.quotedPrice - getTotalPaid(supplier)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : ''}>
          <h1 className="text-3xl font-display font-bold text-stone-800">{t('suppliersTitle')}</h1>
          <p className="text-stone-500 mt-1">{t('manageVendors')}</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className={`flex items-center gap-2 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
        >
          <Plus className="w-5 h-5" />
          {t('addSupplier')}
        </button>
      </div>

      {/* Filters */}
      <div className={`bg-white rounded-xl p-4 border border-stone-100 flex gap-4 items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className="relative flex-1">
          <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400`} />
          <input
            type="text"
            placeholder={t('searchSuppliers')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500`}
            dir={isRTL ? 'rtl' : 'ltr'}
          />
        </div>
        
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
        >
          <option value="all">{t('allTypes')}</option>
          {supplierTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Supplier Cards */}
      <div className="space-y-4">
        {filteredSuppliers.map(supplier => {
          const isExpanded = expandedSupplier === supplier.id
          const totalPaid = getTotalPaid(supplier)
          const remaining = getRemainingBalance(supplier)
          
          return (
            <div 
              key={supplier.id}
              className="bg-white rounded-xl border border-stone-100 overflow-hidden"
            >
              {/* Main Info */}
              <div 
                className="p-6 cursor-pointer hover:bg-stone-50 transition-colors"
                onClick={() => setExpandedSupplier(isExpanded ? null : supplier.id)}
              >
                <div className={`flex items-start justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex-1 ${isRTL ? 'text-right' : ''}`}>
                    <div className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <h3 className="text-lg font-semibold text-stone-800">{supplier.name}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(supplier.status)}`}>
                        {getStatusLabel(supplier.status)}
                      </span>
                    </div>
                    
                    <div className={`flex flex-wrap items-center gap-4 text-sm text-stone-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="font-medium text-sage-600">{supplier.type}</span>
                      {supplier.contactPerson && (
                        <span>{t('contact')}: {supplier.contactPerson}</span>
                      )}
                    </div>

                    <div className={`flex flex-wrap gap-4 mt-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      {supplier.phone && (
                        <a href={`tel:${supplier.phone}`} className={`flex items-center gap-1 text-sm text-stone-500 hover:text-sage-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Phone className="w-4 h-4" />
                          {supplier.phone}
                        </a>
                      )}
                      {supplier.email && (
                        <a href={`mailto:${supplier.email}`} className={`flex items-center gap-1 text-sm text-stone-500 hover:text-sage-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Mail className="w-4 h-4" />
                          {supplier.email}
                        </a>
                      )}
                      {supplier.website && (
                        <a href={`https://${supplier.website}`} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-1 text-sm text-stone-500 hover:text-sage-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Globe className="w-4 h-4" />
                          {t('website')}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={isRTL ? 'text-left' : 'text-right'}>
                      <p className="text-2xl font-bold text-stone-800">₪{supplier.quotedPrice.toLocaleString()}</p>
                      <p className="text-sm text-stone-500">
                        {t('paid')}: <span className="text-sage-600 font-medium">₪{totalPaid.toLocaleString()}</span>
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-stone-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-stone-400" />
                    )}
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="border-t border-stone-100 bg-stone-50/50">
                  {/* Notes */}
                  {supplier.notes && (
                    <div className={`px-6 py-4 border-b border-stone-100 ${isRTL ? 'text-right' : ''}`}>
                      <p className="text-sm text-stone-600">{supplier.notes}</p>
                    </div>
                  )}

                  {/* Payment Summary */}
                  <div className="px-6 py-4 border-b border-stone-100">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-white rounded-lg">
                        <p className="text-sm text-stone-500">{t('totalQuoted')}</p>
                        <p className="text-xl font-bold text-stone-800">₪{supplier.quotedPrice.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg">
                        <p className="text-sm text-stone-500">{t('totalPaid')}</p>
                        <p className="text-xl font-bold text-sage-600">₪{totalPaid.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg">
                        <p className="text-sm text-stone-500">{t('remainingBalance')}</p>
                        <p className="text-xl font-bold text-blush-600">₪{remaining.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="mt-4">
                      <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-sage-500 rounded-full transition-all ${isRTL ? 'float-right' : ''}`}
                          style={{ width: `${(totalPaid/supplier.quotedPrice)*100}%` }}
                        />
                      </div>
                      <p className={`text-xs text-stone-400 mt-1 ${isRTL ? 'text-left' : 'text-right'}`}>
                        {Math.round((totalPaid/supplier.quotedPrice)*100)}% {t('paid')}
                      </p>
                    </div>
                  </div>

                  {/* Payment History */}
                  <div className="px-6 py-4">
                    <div className={`flex items-center justify-between mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <h4 className="font-semibold text-stone-700">{t('paymentHistory')}</h4>
                      <button
                        onClick={(e) => { e.stopPropagation(); setShowPaymentModal(supplier.id) }}
                        className={`flex items-center gap-1 px-3 py-1.5 text-sm bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                      >
                        <Plus className="w-4 h-4" />
                        {t('addPayment')}
                      </button>
                    </div>

                    {supplier.payments.length > 0 ? (
                      <div className="space-y-2">
                        {supplier.payments.map(payment => (
                          <div 
                            key={payment.id}
                            className={`flex items-center justify-between p-3 bg-white rounded-lg border border-stone-100 ${isRTL ? 'flex-row-reverse' : ''}`}
                          >
                            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <div className="w-10 h-10 rounded-lg bg-sage-50 flex items-center justify-center">
                                <CreditCard className="w-5 h-5 text-sage-600" />
                              </div>
                              <div className={isRTL ? 'text-right' : ''}>
                                <p className="font-medium text-stone-700">₪{payment.amount.toLocaleString()}</p>
                                <p className="text-sm text-stone-400">{payment.description}</p>
                              </div>
                            </div>
                            <div className={isRTL ? 'text-left' : 'text-right'}>
                              <p className="text-sm text-stone-600">{payment.method}</p>
                              <p className="text-xs text-stone-400">
                                {new Date(payment.date).toLocaleDateString(isRTL ? 'he-IL' : 'en-US', { 
                                  month: 'short', 
                                  day: 'numeric', 
                                  year: 'numeric' 
                                })}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center py-4 text-stone-400 text-sm">{t('noPaymentsYet')}</p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className={`px-6 py-4 border-t border-stone-100 flex gap-2 ${isRTL ? 'flex-row-reverse justify-start' : 'justify-end'}`}>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleEditSupplier(supplier) }}
                      className={`flex items-center gap-2 px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <Edit className="w-4 h-4" />
                      {t('edit')}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onDelete(supplier.id) }}
                      className={`flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <Trash2 className="w-4 h-4" />
                      {t('delete')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {filteredSuppliers.length === 0 && (
          <div className="bg-white rounded-xl border border-stone-100 p-12 text-center">
            <p className="text-stone-400">{t('noSuppliersFound')}</p>
          </div>
        )}
      </div>

      {/* Add/Edit Supplier Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <h2 className="text-xl font-display font-bold text-stone-800">
                {editingSupplier ? t('editSupplier') : t('addNewSupplier')}
              </h2>
              <button
                onClick={() => { setShowAddModal(false); setEditingSupplier(null) }}
                className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Vendor Type Selection */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('type')}</label>
                <select
                  value={selectedVendorType}
                  onChange={(e) => {
                    setSelectedVendorType(e.target.value)
                    setNewSupplier({ ...newSupplier, type: e.target.value })
                  }}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                >
                  {supplierTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Google Search Buttons */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('search')}</label>
                <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <button
                    type="button"
                    onClick={() => searchGoogleForVendor(`${selectedVendorType} wedding vendor near me`)}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <Search className="w-4 h-4" />
                    Google
                    <ExternalLink className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => searchGoogleMapsForVendor(`${selectedVendorType} wedding`)}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors text-sm ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <MapPin className="w-4 h-4" />
                    Maps
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Vendor Name with Dropdown */}
              <div className="col-span-2 relative" ref={dropdownRef}>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('businessName')} *</label>
                <div className="relative">
                  <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400`} />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={vendorSearch}
                    onChange={(e) => {
                      setVendorSearch(e.target.value)
                      setNewSupplier({ ...newSupplier, name: e.target.value })
                      setShowVendorDropdown(true)
                    }}
                    onFocus={() => setShowVendorDropdown(true)}
                    className={`w-full ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500`}
                    placeholder={t('enterSupplierName')}
                  />
                </div>
                
                {/* Dropdown Suggestions */}
                {showVendorDropdown && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-stone-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                    {/* Suggestions Header */}
                    <div className={`px-3 py-2 bg-stone-50 border-b border-stone-100 ${isRTL ? 'text-right' : ''}`}>
                      <p className="text-xs font-medium text-stone-500">
                        {isRTL ? `הצעות ל${selectedVendorType}` : `Suggested ${selectedVendorType} vendors`}
                      </p>
                    </div>
                    
                    {getFilteredSuggestions().length > 0 ? (
                      getFilteredSuggestions().map((vendor, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => selectVendorSuggestion(vendor)}
                          className={`w-full px-4 py-3 text-left hover:bg-sage-50 transition-colors border-b border-stone-50 last:border-0 ${isRTL ? 'text-right' : ''}`}
                        >
                          <p className="font-medium text-stone-700">{vendor.name}</p>
                          <p className={`text-sm text-stone-400 flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <MapPin className="w-3 h-3" />
                            {vendor.location}
                          </p>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-center text-stone-400 text-sm">
                        {isRTL ? 'לא נמצאו הצעות' : 'No suggestions found'}
                      </div>
                    )}
                    
                    {/* Search Google Option */}
                    <button
                      type="button"
                      onClick={() => searchGoogleForVendor(vendorSearch || `${selectedVendorType} wedding vendor`)}
                      className={`w-full px-4 py-3 bg-blue-50 hover:bg-blue-100 transition-colors flex items-center gap-2 text-blue-600 ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <Search className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {isRTL ? `חפש "${vendorSearch || selectedVendorType}" בגוגל` : `Search "${vendorSearch || selectedVendorType}" on Google`}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('status')}</label>
                <select
                  value={newSupplier.status}
                  onChange={(e) => setNewSupplier({ ...newSupplier, status: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                >
                  <option value="contacted">{t('contacted')}</option>
                  <option value="booked">{t('booked')}</option>
                  <option value="rejected">{t('rejected')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('contactPerson')}</label>
                <input
                  type="text"
                  value={newSupplier.contactPerson}
                  onChange={(e) => setNewSupplier({ ...newSupplier, contactPerson: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder={t('contactName')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('phone')}</label>
                <input
                  type="tel"
                  value={newSupplier.phone}
                  onChange={(e) => setNewSupplier({ ...newSupplier, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder="(555) 555-5555"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('email')}</label>
                <input
                  type="email"
                  value={newSupplier.email}
                  onChange={(e) => setNewSupplier({ ...newSupplier, email: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('website')}</label>
                <input
                  type="text"
                  value={newSupplier.website}
                  onChange={(e) => setNewSupplier({ ...newSupplier, website: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder="www.example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('quotedPrice')} (₪)</label>
                <input
                  type="number"
                  value={newSupplier.quotedPrice}
                  onChange={(e) => setNewSupplier({ ...newSupplier, quotedPrice: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder="0"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('notes')}</label>
                <textarea
                  value={newSupplier.notes}
                  onChange={(e) => setNewSupplier({ ...newSupplier, notes: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  rows={3}
                  placeholder={t('additionalDetails')}
                />
              </div>
            </div>

            <div className={`flex gap-3 mt-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={() => { setShowAddModal(false); setEditingSupplier(null) }}
                className="flex-1 px-4 py-2 border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleSaveSupplier}
                className="flex-1 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors"
              >
                {editingSupplier ? t('saveChanges') : t('addSupplier')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <h2 className="text-xl font-display font-bold text-stone-800">{t('addPayment')}</h2>
              <button
                onClick={() => setShowPaymentModal(null)}
                className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('amount')} (₪) *</label>
                <input
                  type="number"
                  value={newPayment.amount}
                  onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('date')} *</label>
                <input
                  type="date"
                  value={newPayment.date}
                  onChange={(e) => setNewPayment({ ...newPayment, date: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('paymentMethod')}</label>
                <select
                  value={newPayment.method}
                  onChange={(e) => setNewPayment({ ...newPayment, method: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                >
                  <option value="Credit Card">Credit Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Check">Check</option>
                  <option value="Cash">Cash</option>
                  <option value="Venmo">Venmo</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Bit">Bit</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('description')}</label>
                <input
                  type="text"
                  value={newPayment.description}
                  onChange={(e) => setNewPayment({ ...newPayment, description: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder={t('depositFinalPayment')}
                />
              </div>
            </div>

            <div className={`flex gap-3 mt-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={() => setShowPaymentModal(null)}
                className="flex-1 px-4 py-2 border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleAddPayment}
                className={`flex-1 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors flex items-center justify-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <Check className="w-4 h-4" />
                {t('addPayment')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
