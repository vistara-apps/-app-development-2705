import React from 'react'
import { Menu, Settings, Bell, User } from 'lucide-react'

const Header = ({ onMenuClick, project }) => {
  return (
    <header className="bg-surface shadow-card border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-md text-text hover:bg-gray-100 transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
            
            <div className="ml-4 lg:ml-0">
              <h1 className="text-2xl font-bold text-primary">GrowthPilot Pro+</h1>
              {project && (
                <p className="text-sm text-muted">{project.projectName}</p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-md text-muted hover:bg-gray-100 transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-md text-muted hover:bg-gray-100 transition-colors">
              <Settings className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-md text-muted hover:bg-gray-100 transition-colors">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header