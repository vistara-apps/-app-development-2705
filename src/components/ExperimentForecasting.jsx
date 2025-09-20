import React, { useState } from 'react'
import { FlaskConical, Plus, TrendingUp, AlertCircle } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import AIResponse from './ui/AIResponse'
import { useAI } from '../hooks/useAI'

const ExperimentForecasting = ({ project }) => {
  const [experiments, setExperiments] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [currentAnalysis, setCurrentAnalysis] = useState(null)
  const { generateExperimentForecast } = useAI()

  const [formData, setFormData] = useState({
    experimentName: '',
    description: '',
    channel: '',
    budget: '',
    timeline: '',
    expectedOutcome: ''
  })

  const channels = [
    'Content Marketing',
    'Social Media',
    'Email Marketing', 
    'Google Ads',
    'LinkedIn Outreach',
    'SEO',
    'Partnerships',
    'Referral Program',
    'Influencer Marketing',
    'Other'
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsAnalyzing(true)
    
    try {
      const forecast = await generateExperimentForecast({...formData, project})
      
      const newExperiment = {
        id: Date.now().toString(),
        ...formData,
        projectedRevenueUplift: '$45,000',
        confidenceScore: 72,
        scenario_best: '$65,000',
        scenario_worst: '$15,000',
        scenario_mostLikely: '$42,000',
        createdAt: new Date().toISOString()
      }
      
      setExperiments(prev => [newExperiment, ...prev])
      setCurrentAnalysis(forecast)
      setShowForm(false)
      setFormData({
        experimentName: '',
        description: '',
        channel: '',
        budget: '',
        timeline: '',
        expectedOutcome: ''
      })
    } catch (error) {
      console.error('Error forecasting experiment:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Experiment ROI Forecasting</h1>
          <p className="text-muted">
            Plan and forecast the impact of your growth experiments
          </p>
        </div>
        <Button 
          onClick={() => setShowForm(true)}
          variant="primary" 
          className="flex items-center mt-4 sm:mt-0"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Experiment
        </Button>
      </div>

      {/* AI Analysis Response */}
      {currentAnalysis && (
        <AIResponse 
          title="Experiment Forecast Complete"
          content={currentAnalysis}
        />
      )}

      {/* Experiment Form */}
      {showForm && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text">Create New Experiment</h2>
            <Button 
              onClick={() => setShowForm(false)}
              variant="ghost"
              size="sm"
            >
              Cancel
            </Button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Experiment Name"
                value={formData.experimentName}
                onChange={(e) => handleChange('experimentName', e.target.value)}
                placeholder="Q1 LinkedIn Campaign"
                required
              />
              
              <Input
                label="Growth Channel"
                type="select"
                value={formData.channel}
                onChange={(e) => handleChange('channel', e.target.value)}
                options={channels.map(channel => ({ value: channel, label: channel }))}
                required
              />
            </div>

            <Input
              label="Experiment Description"
              type="textarea"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Describe your experiment strategy, target audience, and approach..."
              rows={4}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Budget"
                value={formData.budget}
                onChange={(e) => handleChange('budget', e.target.value)}
                placeholder="$5,000"
                required
              />
              
              <Input
                label="Timeline"
                value={formData.timeline}
                onChange={(e) => handleChange('timeline', e.target.value)}
                placeholder="8 weeks"
                required
              />
            </div>

            <Input
              label="Expected Outcome"
              type="textarea"
              value={formData.expectedOutcome}
              onChange={(e) => handleChange('expectedOutcome', e.target.value)}
              placeholder="What specific results do you expect? (leads, conversions, revenue, etc.)"
              rows={3}
              required
            />

            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="primary"
                disabled={isAnalyzing}
                className="flex items-center"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <FlaskConical className="mr-2 h-4 w-4" />
                    Forecast ROI
                  </>
                )}
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Experiments List */}
      {experiments.length === 0 && !showForm ? (
        <Card>
          <div className="text-center py-12">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gray-100 rounded-full">
                <FlaskConical className="h-10 w-10 text-muted" />
              </div>
            </div>
            <h2 className="text-xl font-semibold text-text mb-4">No Experiments Yet</h2>
            <p className="text-muted mb-6">
              Create your first experiment to get AI-powered ROI forecasts and scenario modeling
            </p>
            <Button 
              onClick={() => setShowForm(true)}
              variant="primary"
              className="flex items-center"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create First Experiment
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {experiments.map((experiment) => (
            <Card key={experiment.id} className="hover:shadow-dropdown transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-text mb-2">{experiment.experimentName}</h3>
                      <div className="flex items-center space-x-4 text-sm text-muted">
                        <span className="bg-gray-100 px-2 py-1 rounded">{experiment.channel}</span>
                        <span>{experiment.budget} budget</span>
                        <span>{experiment.timeline}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted">Confidence Score</p>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${experiment.confidenceScore}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-text">{experiment.confidenceScore}%</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted mb-6">{experiment.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-50 rounded-md">
                      <p className="text-sm text-muted mb-1">Projected Revenue</p>
                      <p className="text-xl font-bold text-primary">{experiment.projectedRevenueUplift}</p>
                    </div>
                    <div className="text-center p-4 bg-emerald-50 rounded-md">
                      <p className="text-sm text-muted mb-1">Best Case</p>
                      <p className="text-xl font-bold text-emerald-600">{experiment.scenario_best}</p>
                    </div>
                    <div className="text-center p-4 bg-amber-50 rounded-md">
                      <p className="text-sm text-muted mb-1">Most Likely</p>
                      <p className="text-xl font-bold text-amber-600">{experiment.scenario_mostLikely}</p>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-md">
                      <p className="text-sm text-muted mb-1">Worst Case</p>
                      <p className="text-xl font-bold text-red-600">{experiment.scenario_worst}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center text-sm text-muted">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      Created {new Date(experiment.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm" className="flex items-center">
                        <TrendingUp className="mr-1 h-3 w-3" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default ExperimentForecasting