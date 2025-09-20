import React, { useState } from 'react'
import { TrendingUp, BarChart3, Calculator, Zap } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Chart from './ui/Chart'
import AIResponse from './ui/AIResponse'
import { useAI } from '../hooks/useAI'

const RevenueProjection = ({ project }) => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [projectionData, setProjectionData] = useState(null)
  const [selectedScenario, setSelectedScenario] = useState('mostLikely')
  const { generateRevenueProjection } = useAI()

  const handleGenerateProjection = async () => {
    setIsGenerating(true)
    try {
      const projection = await generateRevenueProjection(project)
      setProjectionData(projection)
    } catch (error) {
      console.error('Error generating projection:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  // Mock data for demonstration
  const mockRevenueData = {
    scenarios: {
      best: {
        q1: 45000,
        q2: 78000,
        q3: 125000,
        q4: 180000,
        total: 428000
      },
      mostLikely: {
        q1: 32000,
        q2: 58000,
        q3: 89000,
        q4: 125000,
        total: 304000
      },
      worst: {
        q1: 18000,
        q2: 35000,
        q3: 52000,
        q4: 75000,
        total: 180000
      }
    },
    chartData: [
      { month: 'Jan', best: 15000, mostLikely: 10000, worst: 6000 },
      { month: 'Feb', best: 18000, mostLikely: 12000, worst: 7000 },
      { month: 'Mar', best: 22000, mostLikely: 15000, worst: 9000 },
      { month: 'Apr', best: 28000, mostLikely: 19000, worst: 11000 },
      { month: 'May', best: 35000, mostLikely: 24000, worst: 14000 },
      { month: 'Jun', best: 42000, mostLikely: 29000, worst: 17000 },
      { month: 'Jul', best: 50000, mostLikely: 35000, worst: 20000 },
      { month: 'Aug', best: 58000, mostLikely: 41000, worst: 24000 },
      { month: 'Sep', best: 67000, mostLikely: 48000, worst: 28000 },
      { month: 'Oct', best: 75000, mostLikely: 55000, worst: 32000 },
      { month: 'Nov', best: 84000, mostLikely: 62000, worst: 36000 },
      { month: 'Dec', best: 95000, mostLikely: 70000, worst: 42000 }
    ]
  }

  const scenarios = [
    {
      key: 'best',
      name: 'Best Case',
      description: 'Optimistic scenario with high growth',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      key: 'mostLikely',
      name: 'Most Likely',
      description: 'Realistic scenario based on current trends',
      color: 'text-primary',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      key: 'worst',
      name: 'Worst Case',
      description: 'Conservative scenario with challenges',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Scenario-Based Revenue Projection</h1>
        <p className="text-muted">
          Model different revenue scenarios to understand potential outcomes and risks
        </p>
      </div>

      {/* Generate Projection */}
      {!projectionData && (
        <Card>
          <div className="text-center py-12">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-primary rounded-full">
                <Calculator className="h-10 w-10 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-text mb-4">Generate Revenue Projections</h2>
            <p className="text-muted mb-8 max-w-2xl mx-auto">
              Our AI will analyze your business model, growth experiments, and market conditions 
              to create detailed revenue scenarios for the next 12 months.
            </p>
            <Button 
              onClick={handleGenerateProjection}
              disabled={isGenerating}
              variant="primary"
              size="lg"
              className="flex items-center"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating Projections...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-5 w-5" />
                  Generate Projections
                </>
              )}
            </Button>
          </div>
        </Card>
      )}

      {/* AI Analysis Response */}
      {projectionData && (
        <AIResponse 
          title="Revenue Projection Analysis Complete"
          content={projectionData}
        />
      )}

      {/* Revenue Scenarios */}
      {(projectionData || isGenerating) && (
        <>
          {/* Scenario Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {scenarios.map((scenario) => (
              <Card 
                key={scenario.key}
                className={`cursor-pointer transition-all ${
                  selectedScenario === scenario.key 
                    ? `${scenario.borderColor} border-2 ${scenario.bgColor}` 
                    : 'hover:shadow-dropdown'
                }`}
                onClick={() => setSelectedScenario(scenario.key)}
              >
                <div className="text-center">
                  <h3 className={`text-lg font-semibold ${scenario.color} mb-2`}>
                    {scenario.name}
                  </h3>
                  <p className="text-sm text-muted mb-4">{scenario.description}</p>
                  <p className="text-2xl font-bold text-text">
                    ${mockRevenueData.scenarios[scenario.key].total.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted">Annual Revenue</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Revenue Chart */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text flex items-center">
                <BarChart3 className="mr-3 h-6 w-6 text-primary" />
                Monthly Revenue Projection
              </h2>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-emerald-500 rounded mr-2"></div>
                  <span>Best Case</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded mr-2"></div>
                  <span>Most Likely</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
                  <span>Worst Case</span>
                </div>
              </div>
            </div>
            
            <Chart 
              data={mockRevenueData.chartData}
              type="line"
              height={400}
            />
          </Card>

          {/* Quarterly Breakdown */}
          <Card>
            <h2 className="text-xl font-semibold text-text mb-6">Quarterly Revenue Breakdown</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-muted">Quarter</th>
                    <th className="text-right py-3 px-4 font-medium text-emerald-600">Best Case</th>
                    <th className="text-right py-3 px-4 font-medium text-primary">Most Likely</th>
                    <th className="text-right py-3 px-4 font-medium text-red-600">Worst Case</th>
                  </tr>
                </thead>
                <tbody>
                  {['Q1', 'Q2', 'Q3', 'Q4'].map((quarter, index) => {
                    const quarterKey = quarter.toLowerCase()
                    return (
                      <tr key={quarter} className="border-b border-gray-100">
                        <td className="py-3 px-4 font-medium text-text">{quarter} 2024</td>
                        <td className="text-right py-3 px-4 text-emerald-600">
                          ${mockRevenueData.scenarios.best[quarterKey].toLocaleString()}
                        </td>
                        <td className="text-right py-3 px-4 text-primary">
                          ${mockRevenueData.scenarios.mostLikely[quarterKey].toLocaleString()}
                        </td>
                        <td className="text-right py-3 px-4 text-red-600">
                          ${mockRevenueData.scenarios.worst[quarterKey].toLocaleString()}
                        </td>
                      </tr>
                    )
                  })}
                  <tr className="bg-gray-50 font-semibold">
                    <td className="py-3 px-4 text-text">Total Annual</td>
                    <td className="text-right py-3 px-4 text-emerald-600">
                      ${mockRevenueData.scenarios.best.total.toLocaleString()}
                    </td>
                    <td className="text-right py-3 px-4 text-primary">
                      ${mockRevenueData.scenarios.mostLikely.total.toLocaleString()}
                    </td>
                    <td className="text-right py-3 px-4 text-red-600">
                      ${mockRevenueData.scenarios.worst.total.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          {/* Key Insights */}
          <Card>
            <h2 className="text-xl font-semibold text-text mb-6">Key Insights & Risk Assessment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-text mb-3">Growth Opportunities</h3>
                <ul className="space-y-2">
                  <li className="text-sm text-muted flex items-start">
                    <TrendingUp className="h-4 w-4 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    Strong Q3-Q4 growth potential with seasonal uptick
                  </li>
                  <li className="text-sm text-muted flex items-start">
                    <TrendingUp className="h-4 w-4 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    Content marketing experiments showing 40% higher conversion
                  </li>
                  <li className="text-sm text-muted flex items-start">
                    <TrendingUp className="h-4 w-4 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    Enterprise segment expansion could drive 25% revenue boost
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-text mb-3">Risk Factors</h3>
                <ul className="space-y-2">
                  <li className="text-sm text-muted flex items-start">
                    <div className="w-4 h-4 bg-amber-500 rounded-full mr-2 mt-0.5 flex-shrink-0"></div>
                    Market saturation could impact customer acquisition costs
                  </li>
                  <li className="text-sm text-muted flex items-start">
                    <div className="w-4 h-4 bg-amber-500 rounded-full mr-2 mt-0.5 flex-shrink-0"></div>
                    Dependency on single channel creates vulnerability
                  </li>
                  <li className="text-sm text-muted flex items-start">
                    <div className="w-4 h-4 bg-amber-500 rounded-full mr-2 mt-0.5 flex-shrink-0"></div>
                    Economic downturn could reduce enterprise spending
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  )
}

export default RevenueProjection