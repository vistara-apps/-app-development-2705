import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ChannelPrioritization from './components/ChannelPrioritization'
import ExperimentForecasting from './components/ExperimentForecasting'
import RevenueProjection from './components/RevenueProjection'
import MonetizationAdvisor from './components/MonetizationAdvisor'
import ProjectSetup from './components/ProjectSetup'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentProject, setCurrentProject] = useState(null)

  const handleProjectCreate = (projectData) => {
    setCurrentProject(projectData)
    setCurrentView('dashboard')
  }

  const renderCurrentView = () => {
    if (!currentProject) {
      return <ProjectSetup onProjectCreate={handleProjectCreate} />
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard project={currentProject} />
      case 'channels':
        return <ChannelPrioritization project={currentProject} />
      case 'experiments':
        return <ExperimentForecasting project={currentProject} />
      case 'revenue':
        return <RevenueProjection project={currentProject} />
      case 'monetization':
        return <MonetizationAdvisor project={currentProject} />
      default:
        return <Dashboard project={currentProject} />
    }
  }

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        currentView={currentView}
        onViewChange={setCurrentView}
        hasProject={!!currentProject}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          onMenuClick={() => setSidebarOpen(true)}
          project={currentProject}
        />
        
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {renderCurrentView()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App