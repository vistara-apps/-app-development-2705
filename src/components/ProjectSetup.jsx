import React, { useState } from 'react'
import { Rocket, ArrowRight } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const ProjectSetup = ({ onProjectCreate }) => {
  const [formData, setFormData] = useState({
    projectName: '',
    companyName: '',
    industry: '',
    businessStage: '',
    targetMarket: '',
    productOffering: ''
  })

  const businessStages = [
    'Pre-launch',
    'Early stage (0-1 year)',
    'Growth stage (1-3 years)',
    'Scaling stage (3+ years)'
  ]

  const industries = [
    'SaaS',
    'E-commerce',
    'FinTech',
    'HealthTech',
    'EdTech',
    'MarTech',
    'Other'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (Object.values(formData).every(value => value.trim())) {
      onProjectCreate({
        ...formData,
        projectId: Date.now().toString(),
        createdAt: new Date().toISOString()
      })
    }
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary rounded-full">
              <Rocket className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-text mb-4">Welcome to GrowthPilot Pro+</h1>
          <p className="text-lg text-muted">Let's set up your first growth project to get started</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Project Name"
                value={formData.projectName}
                onChange={(e) => handleChange('projectName', e.target.value)}
                placeholder="Q1 2024 Growth Initiative"
                required
              />
              
              <Input
                label="Company Name"
                value={formData.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                placeholder="Your startup name"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Industry"
                type="select"
                value={formData.industry}
                onChange={(e) => handleChange('industry', e.target.value)}
                options={industries.map(industry => ({ value: industry, label: industry }))}
                required
              />
              
              <Input
                label="Business Stage"
                type="select"
                value={formData.businessStage}
                onChange={(e) => handleChange('businessStage', e.target.value)}
                options={businessStages.map(stage => ({ value: stage, label: stage }))}
                required
              />
            </div>

            <Input
              label="Target Market"
              value={formData.targetMarket}
              onChange={(e) => handleChange('targetMarket', e.target.value)}
              placeholder="e.g., Small businesses in North America, B2B SaaS companies"
              required
            />

            <Input
              label="Product Offering"
              type="textarea"
              value={formData.productOffering}
              onChange={(e) => handleChange('productOffering', e.target.value)}
              placeholder="Describe your product or service and its key value proposition"
              rows={4}
              required
            />

            <div className="flex justify-end">
              <Button type="submit" variant="primary" className="flex items-center">
                Create Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default ProjectSetup