import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Guests from './pages/Guests'
import Seating from './pages/Seating'
import Budget from './pages/Budget'
import Suppliers from './pages/Suppliers'
import Analysis from './pages/Analysis'

// Import mock data
import { 
  mockTasks, 
  mockGuests, 
  mockTables, 
  mockSuppliers, 
  weddingInfo,
  budgetCategories 
} from './data/mockData'

function App() {
  // State management for all data
  const [tasks, setTasks] = useState(mockTasks)
  const [guests, setGuests] = useState(mockGuests)
  const [tables, setTables] = useState(mockTables)

  // Table handlers
  const handleAddTable = (newTable) => {
    const maxId = Math.max(...tables.map(t => t.id), 0)
    setTables([...tables, { ...newTable, id: maxId + 1 }])
  }

  const handleUpdateTable = (tableId, updates) => {
    setTables(tables.map(table =>
      table.id === tableId ? { ...table, ...updates } : table
    ))
  }

  const handleDeleteTable = (tableId) => {
    setTables(tables.filter(table => table.id !== tableId))
  }
  const [suppliers, setSuppliers] = useState(mockSuppliers)
  const [wedding, setWedding] = useState(weddingInfo)
  const [budget] = useState(budgetCategories)

  // Wedding info handlers
  const handleUpdateWedding = (updates) => {
    setWedding(prev => ({ ...prev, ...updates }))
  }

  // Task handlers
  const handleAddTask = (newTask) => {
    setTasks([...tasks, { ...newTask, id: Date.now() }])
  }

  const handleUpdateTask = (taskId, updates) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ))
  }

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  // Guest handlers
  const handleAddGuest = (newGuest) => {
    setGuests([...guests, { ...newGuest, id: Date.now() }])
  }

  const handleUpdateGuest = (guestId, updates) => {
    setGuests(guests.map(guest => 
      guest.id === guestId ? { ...guest, ...updates } : guest
    ))
  }

  const handleDeleteGuest = (guestId) => {
    setGuests(guests.filter(guest => guest.id !== guestId))
  }

  // Supplier handlers
  const handleAddSupplier = (newSupplier) => {
    setSuppliers([...suppliers, { ...newSupplier, id: Date.now(), payments: [] }])
  }

  const handleUpdateSupplier = (supplierId, updates) => {
    setSuppliers(suppliers.map(supplier => 
      supplier.id === supplierId ? { ...supplier, ...updates } : supplier
    ))
  }

  const handleDeleteSupplier = (supplierId) => {
    setSuppliers(suppliers.filter(supplier => supplier.id !== supplierId))
  }

  const handleAddPayment = (supplierId, payment) => {
    setSuppliers(suppliers.map(supplier => {
      if (supplier.id === supplierId) {
        return {
          ...supplier,
          payments: [...supplier.payments, { ...payment, id: Date.now() }]
        }
      }
      return supplier
    }))
  }

  // Seating handlers
  const handleAssignSeat = (guestId, tableId) => {
    setGuests(guests.map(guest =>
      guest.id === guestId ? { ...guest, tableAssignment: tableId } : guest
    ))
  }

  return (
    <Layout wedding={wedding} onUpdateWedding={handleUpdateWedding}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route 
          path="/dashboard" 
          element={
            <Dashboard 
              wedding={wedding}
              tasks={tasks}
              guests={guests}
              suppliers={suppliers}
              budget={budget}
            />
          } 
        />
        <Route 
          path="/tasks" 
          element={
            <Tasks 
              tasks={tasks}
              onAdd={handleAddTask}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          } 
        />
        <Route 
          path="/guests" 
          element={
            <Guests 
              guests={guests}
              onAdd={handleAddGuest}
              onUpdate={handleUpdateGuest}
              onDelete={handleDeleteGuest}
            />
          } 
        />
        <Route 
          path="/seating" 
          element={
            <Seating 
              guests={guests}
              tables={tables}
              onAssignSeat={handleAssignSeat}
              onUpdateTable={handleUpdateTable}
              onAddTable={handleAddTable}
              onDeleteTable={handleDeleteTable}
            />
          } 
        />
        <Route 
          path="/budget" 
          element={
            <Budget 
              budget={budget}
              suppliers={suppliers}
              wedding={wedding}
            />
          } 
        />
        <Route 
          path="/suppliers" 
          element={
            <Suppliers 
              suppliers={suppliers}
              onAdd={handleAddSupplier}
              onUpdate={handleUpdateSupplier}
              onDelete={handleDeleteSupplier}
              onAddPayment={handleAddPayment}
            />
          } 
        />
        <Route 
          path="/analysis" 
          element={
            <Analysis 
              guests={guests}
              budget={budget}
              suppliers={suppliers}
              wedding={wedding}
            />
          } 
        />
      </Routes>
    </Layout>
  )
}

export default App
