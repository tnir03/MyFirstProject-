import { useLanguage } from '../../context/LanguageContext'
import { Globe } from 'lucide-react'

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'he', name: 'עברית', flag: '🇮🇱' },
]

export default function LanguagePicker() {
  const { language, setLanguage } = useLanguage()
  
  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-stone-100 transition-colors w-full">
        <Globe className="w-4 h-4 text-stone-500" />
        <span className="text-sm text-stone-600">
          {languages.find(l => l.code === language)?.flag} {languages.find(l => l.code === language)?.name}
        </span>
      </button>
      
      <div className="absolute left-0 right-0 bottom-full mb-1 bg-white rounded-lg shadow-lg border border-stone-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`flex items-center gap-2 w-full px-3 py-2 text-sm text-left hover:bg-stone-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
              language === lang.code ? 'bg-sage-50 text-sage-700' : 'text-stone-600'
            }`}
          >
            <span>{lang.flag}</span>
            <span>{lang.name}</span>
            {language === lang.code && (
              <span className="ml-auto text-sage-600">✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

