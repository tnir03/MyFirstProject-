import { useState } from 'react'
import { 
  Plus, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Calendar,
  Filter,
  Search
} from 'lucide-react'
import { taskCategories } from '../data/mockData'
import { useLanguage } from '../context/LanguageContext'

export default function Tasks({ tasks, onAdd, onUpdate, onDelete }) {
  const { t, isRTL } = useLanguage()
  const [filter, setFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newTask, setNewTask] = useState({
    title: '',
    category: 'Venue',
    priority: 'medium',
    dueDate: '',
    completed: false
  })

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesStatus = filter === 'all' || 
      (filter === 'completed' && task.completed) ||
      (filter === 'pending' && !task.completed)
    const matchesCategory = categoryFilter === 'all' || task.category === categoryFilter
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesCategory && matchesSearch
  })

  // Group tasks by category
  const groupedTasks = filteredTasks.reduce((acc, task) => {
    if (!acc[task.category]) acc[task.category] = []
    acc[task.category].push(task)
    return acc
  }, {})

  const handleAddTask = () => {
    if (newTask.title && newTask.dueDate) {
      onAdd(newTask)
      setNewTask({ title: '', category: 'Venue', priority: 'medium', dueDate: '', completed: false })
      setShowAddModal(false)
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-700 border-green-200'
      default: return 'bg-stone-100 text-stone-700 border-stone-200'
    }
  }

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high': return t('high')
      case 'medium': return t('medium')
      case 'low': return t('low')
      default: return priority
    }
  }

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    overdue: tasks.filter(t => !t.completed && new Date(t.dueDate) < new Date()).length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : ''}>
          <h1 className="text-3xl font-display font-bold text-stone-800">{t('tasks')}</h1>
          <p className="text-stone-500 mt-1">{t('keepTrack')}</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className={`flex items-center gap-2 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
        >
          <Plus className="w-5 h-5" />
          {t('addTask')}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 border border-stone-100 text-center">
          <p className="text-2xl font-bold text-stone-800">{stats.total}</p>
          <p className="text-sm text-stone-500">{t('totalTasks')}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-100 text-center">
          <p className="text-2xl font-bold text-sage-600">{stats.completed}</p>
          <p className="text-sm text-stone-500">{t('completed')}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-100 text-center">
          <p className="text-2xl font-bold text-red-600">{stats.overdue}</p>
          <p className="text-sm text-stone-500">{t('overdue')}</p>
        </div>
      </div>

      {/* Filters */}
      <div className={`bg-white rounded-xl p-4 border border-stone-100 flex flex-wrap gap-4 items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={`relative flex-1 min-w-[200px] ${isRTL ? 'text-right' : ''}`}>
          <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400`} />
          <input
            type="text"
            placeholder={t('searchTasks')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-sage-500`}
            dir={isRTL ? 'rtl' : 'ltr'}
          />
        </div>
        
        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Filter className="w-4 h-4 text-stone-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            <option value="all">{t('allStatus')}</option>
            <option value="pending">{t('pending')}</option>
            <option value="completed">{t('completed')}</option>
          </select>
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          <option value="all">{t('allCategories')}</option>
          {taskCategories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Task List */}
      <div className="space-y-6">
        {Object.entries(groupedTasks).map(([category, categoryTasks]) => (
          <div key={category} className="bg-white rounded-xl border border-stone-100 overflow-hidden">
            <div className={`px-6 py-4 bg-stone-50 border-b border-stone-100 ${isRTL ? 'text-right' : ''}`}>
              <h2 className="font-semibold text-stone-700">{category}</h2>
            </div>
            <div className="divide-y divide-stone-100">
              {categoryTasks.map(task => {
                const isOverdue = !task.completed && new Date(task.dueDate) < new Date()
                return (
                  <div 
                    key={task.id}
                    className={`px-6 py-4 flex items-center gap-4 hover:bg-stone-50 transition-colors ${isRTL ? 'flex-row-reverse' : ''} ${
                      task.completed ? 'opacity-60' : ''
                    }`}
                  >
                    <button
                      onClick={() => onUpdate(task.id, { completed: !task.completed })}
                      className="flex-shrink-0"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-sage-600" />
                      ) : (
                        <Circle className="w-6 h-6 text-stone-300 hover:text-sage-500" />
                      )}
                    </button>
                    
                    <div className={`flex-1 min-w-0 ${isRTL ? 'text-right' : ''}`}>
                      <p className={`font-medium ${task.completed ? 'line-through text-stone-400' : 'text-stone-700'}`}>
                        {task.title}
                      </p>
                    </div>

                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(task.priority)}`}>
                      {getPriorityLabel(task.priority)}
                    </span>

                    <div className={`flex items-center gap-1 text-sm ${isRTL ? 'flex-row-reverse' : ''} ${isOverdue ? 'text-red-600' : 'text-stone-500'}`}>
                      <Calendar className="w-4 h-4" />
                      {new Date(task.dueDate).toLocaleDateString(isRTL ? 'he-IL' : 'en-US', { month: 'short', day: 'numeric' })}
                    </div>

                    <button
                      onClick={() => onDelete(task.id)}
                      className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {Object.keys(groupedTasks).length === 0 && (
          <div className="bg-white rounded-xl border border-stone-100 p-12 text-center">
            <p className="text-stone-400">{t('noTasksFound')}</p>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4" dir={isRTL ? 'rtl' : 'ltr'}>
            <h2 className="text-xl font-display font-bold text-stone-800 mb-6">{t('addNewTask')}</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('taskTitle')}</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                  placeholder={t('enterTaskTitle')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('category')}</label>
                <select
                  value={newTask.category}
                  onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                >
                  {taskCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('priority')}</label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                >
                  <option value="low">{t('low')}</option>
                  <option value="medium">{t('medium')}</option>
                  <option value="high">{t('high')}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">{t('dueDate')}</label>
                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-sage-500"
                />
              </div>
            </div>

            <div className={`flex gap-3 mt-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors"
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleAddTask}
                className="flex-1 px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors"
              >
                {t('addTask')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
