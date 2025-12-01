import Sidebar from './Sidebar'
import { useLanguage } from '../../context/LanguageContext'

export default function Layout({ children, wedding, onUpdateWedding }) {
  const { isRTL } = useLanguage()
  
  return (
    <div 
      className={`flex min-h-screen bg-stone-50 ${isRTL ? 'flex-row-reverse' : ''}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Sidebar wedding={wedding} onUpdateWedding={onUpdateWedding} />
      <main className={`flex-1 ${isRTL ? 'mr-64' : 'ml-64'} p-8`}>
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
