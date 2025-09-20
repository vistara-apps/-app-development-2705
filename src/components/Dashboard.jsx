import React from 'react'
import { TrendingUp, Target, FlaskConical, DollarSign } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const Dashboard = ({ project }) => {
  const quickStats = [
    {
      title: 'Recommended Channels',
      value: '3',
      change: '+2 from last week',
      icon: Target,
      color: 'text-primary'
    },
    {
      title: 'Active Experiments',
      value: '2',
      change: 'In progress',
      icon: FlaskConical,
      color: 'text-accent'
    },
    {
      title: 'Revenue Forecast',
      value: '$125K',
      change: '+15% confidence',
      icon: TrendingUp,
      color: 'text-emerald-600'
    },
    {
      title: 'ROI Potential',
      value: '340%',
      change: 'Best case scenario',
      icon: DollarSign,
      color: 'text-amber-600'
    }
  ]

  const recentActivity = [
    {
      action: 'Channel analysis completed',
      time: '2 hours ago',
      type: 'success'
    },
    {
      action: 'New experiment created',
      time: '1 day ago',
      type: 'info'
    },
    {
      action: 'Revenue projection updated',
      time: '2 days ago',
      type: 'warning'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Growth Dashboard</h1>
        <p className="text-muted">
          Welcome back! Here's what's happening with {project.projectName}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="hover:shadow-dropdown transition-shadow">
              <div className="flex items-center">
                <div className={`p-2 rounded-md bg-gray-50 ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted">{stat.title}</p>
                  <p className="text-2xl font-bold text-text">{stat.value}</p>
                  <p className="text-xs text-muted">{stat.change}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-xl font-semibold text-text mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-gray-200 rounded-md hover:border-primary transition-colors cursor-pointer">
                <Target className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-medium text-text mb-2">Analyze Channels</h3>
                <p className="text-sm text-muted mb-4">Get AI-powered recommendations for your best growth channels</p>
                <Button variant="outline" size="sm">Get Started</Button>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-md hover:border-primary transition-colors cursor-pointer">
                <FlaskConical className="h-8 w-8 text-accent mb-3" />
                <h3 className="font-medium text-text mb-2">Plan Experiment</h3>
                <p className="text-sm text-muted mb-4">Forecast ROI for your next growth experiment</p>
                <Button variant="outline" size="sm">Create</Button>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-md hover:border-primary transition-colors cursor-pointer">
                <TrendingUp className="h-8 w-8 text-emerald-600 mb-3" />
                <h3 className="font-medium text-text mb-2">Revenue Model</h3>
                <p className="text-sm text-muted mb-4">Build scenario-based revenue projections</p>
                <Button variant="outline" size="sm">Model</Button>
              </div>
              
              <div className="p-4 border border-gray-200 rounded-md hover:border-primary transition-colors cursor-pointer">
                <DollarSign className="h-8 w-8 text-amber-600 mb-3" />
                <h3 className="font-medium text-text mb-2">Monetization</h3>
                <p className="text-sm text-muted mb-4">Get pricing and monetization recommendations</p>
                <Button variant="outline" size="sm">Optimize</Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <div>
          <Card>
            <h2 className="text-xl font-semibold text-text mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`
                    w-2 h-2 rounded-full mt-2 flex-shrink-0
                    ${activity.type === 'success' ? 'bg-accent' : 
                      activity.type === 'info' ? 'bg-primary' : 'bg-amber-500'}
                  `} />
                  <div>
                    <p className="text-sm font-medium text-text">{activity.action}</p>
                    <p className="text-xs text-muted">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Project Info */}
          <Card className="mt-6">
            <h2 className="text-lg font-semibold text-text mb-4">Project Details</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-muted">Industry</p>
                <p className="text-sm text-text">{project.industry}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted">Stage</p>
                <p className="text-sm text-text">{project.businessStage}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted">Target Market</p>
                <p className="text-sm text-text">{project.targetMarket}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Dashboard