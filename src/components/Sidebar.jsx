import React from 'react'
import { 
  Home, 
  Target, 
  FlaskConical, 
  TrendingUp, 
  DollarSign, 
  X 
} from 'lucide-react'

const Sidebar = ({ isOpen, onClose, currentView, onViewChange, hasProject }) => {
  const navigation = [
    { name: 'Dashboard', key: 'dashboard', icon: Home },
    { name: 'Channel Prioritization', key: 'channels', icon: Target },
    { name: 'Experiment Forecasting', key: 'experiments', icon: FlaskConical },
    { name: 'Revenue Projection', key: 'revenue', icon: TrendingUp },
    { name: 'Monetization Advisor', key: 'monetization', icon: DollarSign },
  ]

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-surface shadow-dropdown transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <span className="text-lg font-semibold text-text">Navigation</span>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-muted hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8">
          <div className="px-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.key
              const isDisabled = !hasProject && item.key !== 'dashboard'
              
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    if (!isDisabled) {
                      onViewChange(item.key)
                      onClose()
                    }
                  }}
                  disabled={isDisabled}
                  className={`
                    w-full flex items-center px-3 py-2 text-left rounded-md text-sm font-medium transition-colors
                    ${isActive 
                      ? 'bg-primary text-white' 
                      : isDisabled
                        ? 'text-gray-400 cursor-not-allowed'
                        : 'text-text hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </button>
              )
            })}
          </div>
        </nav>
      </div>
    </>
  )
}

export default Sidebar