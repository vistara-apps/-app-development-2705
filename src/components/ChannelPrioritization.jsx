import React, { useState } from 'react'
import { Target, Zap, TrendingUp, BarChart3 } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import AIResponse from './ui/AIResponse'
import { useAI } from '../hooks/useAI'

const ChannelPrioritization = ({ project }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [channelRecommendations, setChannelRecommendations] = useState(null)
  const { generateChannelRecommendations } = useAI()

  const handleAnalyzeChannels = async () => {
    setIsAnalyzing(true)
    try {
      const recommendations = await generateChannelRecommendations(project)
      setChannelRecommendations(recommendations)
    } catch (error) {
      console.error('Error analyzing channels:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const mockChannels = [
    {
      name: 'Content Marketing',
      predictedROI: '245%',
      confidenceScore: 85,
      description: 'Blog posts, SEO content, and thought leadership articles targeting your audience',
      pros: ['High long-term value', 'Builds authority', 'Cost-effective'],
      cons: ['Takes time to see results', 'Requires consistent effort'],
      investment: '$2,000/month'
    },
    {
      name: 'LinkedIn Outreach',
      predictedROI: '180%',
      confidenceScore: 78,
      description: 'Direct outreach to decision makers in your target market',
      pros: ['Direct access to prospects', 'Quick feedback', 'Scalable'],
      cons: ['Requires personal touch', 'Platform limitations'],
      investment: '$1,500/month'
    },
    {
      name: 'Google Ads',
      predictedROI: '165%',
      confidenceScore: 72,
      description: 'Targeted search and display advertising campaigns',
      pros: ['Immediate results', 'Precise targeting', 'Measurable'],
      cons: ['Can be expensive', 'Requires optimization'],
      investment: '$3,000/month'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">AI Channel Prioritization</h1>
        <p className="text-muted">
          Discover the top 3 growth channels most likely to succeed for {project.companyName}
        </p>
      </div>

      {/* Analysis Trigger */}
      {!channelRecommendations && (
        <Card>
          <div className="text-center py-12">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-primary rounded-full">
                <Target className="h-10 w-10 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-text mb-4">Ready to Find Your Best Channels?</h2>
            <p className="text-muted mb-8 max-w-2xl mx-auto">
              Our AI will analyze your business stage, industry, and target market to recommend 
              the most effective growth channels with predicted ROI for each.
            </p>
            <Button 
              onClick={handleAnalyzeChannels}
              disabled={isAnalyzing}
              variant="primary"
              size="lg"
              className="flex items-center"
            >
              {isAnalyzing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Analyzing Channels...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-5 w-5" />
                  Analyze Growth Channels
                </>
              )}
            </Button>
          </div>
        </Card>
      )}

      {/* AI Analysis Response */}
      {channelRecommendations && (
        <AIResponse 
          title="AI Channel Analysis Complete"
          content={channelRecommendations}
        />
      )}

      {/* Channel Recommendations */}
      {(channelRecommendations || isAnalyzing) && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-text flex items-center">
            <TrendingUp className="mr-3 h-6 w-6 text-primary" />
            Recommended Growth Channels
          </h2>
          
          <div className="grid gap-6">
            {mockChannels.map((channel, index) => (
              <Card key={index} className="hover:shadow-dropdown transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="flex items-center justify-center w-8 h-8 bg-primary text-white rounded-full text-sm font-bold">
                          {index + 1}
                        </span>
                        <h3 className="text-xl font-semibold text-text">{channel.name}</h3>
                      </div>
                      <div className="ml-auto flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-muted">Predicted ROI</p>
                          <p className="text-2xl font-bold text-accent">{channel.predictedROI}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted">Confidence</p>
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full" 
                                style={{ width: `${channel.confidenceScore}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-text">{channel.confidenceScore}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-muted mb-6">{channel.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-text mb-2">Advantages</h4>
                        <ul className="space-y-1">
                          {channel.pros.map((pro, i) => (
                            <li key={i} className="text-sm text-muted flex items-center">
                              <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-text mb-2">Considerations</h4>
                        <ul className="space-y-1">
                          {channel.cons.map((con, i) => (
                            <li key={i} className="text-sm text-muted flex items-center">
                              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted">Recommended Investment</p>
                        <p className="text-lg font-semibold text-text">{channel.investment}</p>
                      </div>
                      <Button variant="outline" className="flex items-center">
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Create Experiment
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ChannelPrioritization