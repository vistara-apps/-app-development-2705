import React, { useState } from 'react'
import { DollarSign, Zap, TrendingUp, Users, Target } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import AIResponse from './ui/AIResponse'
import { useAI } from '../hooks/useAI'

const MonetizationAdvisor = ({ project }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [monetizationAdvice, setMonetizationAdvice] = useState(null)
  const { generateMonetizationStrategy } = useAI()

  const handleAnalyzeMonetization = async () => {
    setIsAnalyzing(true)
    try {
      const advice = await generateMonetizationStrategy(project)
      setMonetizationAdvice(advice)
    } catch (error) {
      console.error('Error analyzing monetization:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const pricingTiers = [
    {
      name: 'Starter',
      price: '$49',
      period: '/month',
      description: 'Perfect for early-stage startups testing growth strategies',
      features: [
        'Basic channel analysis',
        'Up to 3 experiments per month',
        'Simple revenue forecasting',
        'Email support',
        'Core analytics dashboard'
      ],
      targetAudience: 'Solo founders, small teams (1-3 people)',
      marketFit: 'Pre-launch to early revenue',
      recommended: false
    },
    {
      name: 'Professional',
      price: '$149',
      period: '/month',
      description: 'Comprehensive growth toolkit for scaling startups',
      features: [
        'Advanced AI channel prioritization',
        'Unlimited experiments',
        'Scenario-based revenue modeling',
        'Monetization strategy advisor',
        'Priority support',
        'Custom integrations',
        'Team collaboration tools'
      ],
      targetAudience: 'Growth teams, established startups (4-20 people)',
      marketFit: 'Product-market fit to scaling phase',
      recommended: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Tailored solutions for high-growth companies',
      features: [
        'All Professional features',
        'Dedicated success manager',
        'Custom model training',
        'API access',
        'White-label options',
        'Advanced security',
        'SLA guarantees'
      ],
      targetAudience: 'Large teams, enterprise clients (20+ people)',
      marketFit: 'Rapid scaling to market leadership',
      recommended: false
    }
  ]

  const monetizationModels = [
    {
      name: 'Freemium',
      description: 'Free tier with paid upgrades',
      pros: ['Low barrier to entry', 'Viral growth potential', 'Large user base'],
      cons: ['Low conversion rates', 'High support costs', 'Feature complexity'],
      bestFor: 'Consumer products, network effects',
      conversionRate: '2-5%',
      arpu: '$15-30'
    },
    {
      name: 'Subscription',
      description: 'Recurring monthly/annual payments',
      pros: ['Predictable revenue', 'High customer LTV', 'Scalable growth'],
      cons: ['Higher acquisition costs', 'Churn management', 'Feature expectations'],
      bestFor: 'B2B SaaS, ongoing value delivery',
      conversionRate: '15-25%',
      arpu: '$50-200'
    },
    {
      name: 'Usage-Based',
      description: 'Pay per use or consumption',
      pros: ['Fair pricing', 'Scales with value', 'Low commitment'],
      cons: ['Unpredictable revenue', 'Complex billing', 'Usage optimization'],
      bestFor: 'APIs, infrastructure, variable usage',
      conversionRate: '10-20%',
      arpu: '$25-100'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Monetization Strategy Advisor</h1>
        <p className="text-muted">
          Get AI-powered recommendations for pricing models and monetization strategies
        </p>
      </div>

      {/* Analysis Trigger */}
      {!monetizationAdvice && (
        <Card>
          <div className="text-center py-12">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-primary rounded-full">
                <DollarSign className="h-10 w-10 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-text mb-4">Optimize Your Monetization Strategy</h2>
            <p className="text-muted mb-8 max-w-2xl mx-auto">
              Our AI will analyze your target market, product offering, and business stage to recommend 
              the optimal pricing model and monetization strategy for maximum revenue growth.
            </p>
            <Button 
              onClick={handleAnalyzeMonetization}
              disabled={isAnalyzing}
              variant="primary"
              size="lg"
              className="flex items-center"
            >
              {isAnalyzing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Analyzing Strategy...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-5 w-5" />
                  Analyze Monetization
                </>
              )}
            </Button>
          </div>
        </Card>
      )}

      {/* AI Analysis Response */}
      {monetizationAdvice && (
        <AIResponse 
          title="Monetization Strategy Analysis Complete"
          content={monetizationAdvice}
        />
      )}

      {/* Recommended Pricing Tiers */}
      {(monetizationAdvice || isAnalyzing) && (
        <>
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-text flex items-center">
              <Target className="mr-3 h-6 w-6 text-primary" />
              Recommended Pricing Structure
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {pricingTiers.map((tier, index) => (
                <Card 
                  key={index} 
                  className={`relative ${
                    tier.recommended 
                      ? 'border-2 border-primary shadow-dropdown' 
                      : 'hover:shadow-dropdown'
                  } transition-all`}
                >
                  {tier.recommended && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-3 py-1 text-sm font-medium rounded-full">
                        Recommended
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold text-text mb-2">{tier.name}</h3>
                    <div className="flex items-baseline justify-center mb-2">
                      <span className="text-3xl font-bold text-text">{tier.price}</span>
                      <span className="text-muted ml-1">{tier.period}</span>
                    </div>
                    <p className="text-sm text-muted">{tier.description}</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-medium text-text mb-2">Features</h4>
                      <ul className="space-y-1">
                        {tier.features.map((feature, i) => (
                          <li key={i} className="text-sm text-muted flex items-center">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium text-text mb-1">Target Audience</h4>
                      <p className="text-sm text-muted">{tier.targetAudience}</p>
                    </div>

                    <div>
                      <h4 className="font-medium text-text mb-1">Best For</h4>
                      <p className="text-sm text-muted">{tier.marketFit}</p>
                    </div>
                  </div>

                  <Button 
                    variant={tier.recommended ? "primary" : "outline"} 
                    className="w-full"
                  >
                    {tier.price === 'Custom' ? 'Contact Sales' : 'Choose Plan'}
                  </Button>
                </Card>
              ))}
            </div>
          </div>

          {/* Monetization Models Comparison */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-text flex items-center">
              <TrendingUp className="mr-3 h-6 w-6 text-primary" />
              Monetization Model Analysis
            </h2>
            
            <div className="grid gap-6">
              {monetizationModels.map((model, index) => (
                <Card key={index} className="hover:shadow-dropdown transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-text">{model.name}</h3>
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="text-center">
                            <p className="text-muted">Conversion Rate</p>
                            <p className="font-semibold text-text">{model.conversionRate}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-muted">Avg. Revenue</p>
                            <p className="font-semibold text-text">{model.arpu}</p>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-muted mb-6">{model.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h4 className="font-medium text-text mb-2 flex items-center">
                            <div className="w-2 h-2 bg-accent rounded-full mr-2"></div>
                            Advantages
                          </h4>
                          <ul className="space-y-1">
                            {model.pros.map((pro, i) => (
                              <li key={i} className="text-sm text-muted flex items-center">
                                <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-text mb-2 flex items-center">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mr-2"></div>
                            Considerations
                          </h4>
                          <ul className="space-y-1">
                            {model.cons.map((con, i) => (
                              <li key={i} className="text-sm text-muted flex items-center">
                                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted">Best For</p>
                            <p className="text-sm text-text">{model.bestFor}</p>
                          </div>
                          <Button variant="outline" size="sm" className="flex items-center">
                            <Users className="mr-1 h-3 w-3" />
                            Learn More
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Key Recommendations */}
          <Card>
            <h2 className="text-xl font-semibold text-text mb-6">Key Monetization Recommendations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-medium text-text mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-accent mr-2" />
                  Pricing Strategy
                </h3>
                <ul className="space-y-3">
                  <li className="text-sm text-muted">
                    Start with a <strong>Professional tier at $149/month</strong> as your primary offering
                  </li>
                  <li className="text-sm text-muted">
                    Offer <strong>annual discounts (20-25%)</strong> to improve cash flow and reduce churn
                  </li>
                  <li className="text-sm text-muted">
                    Consider a <strong>14-day free trial</strong> instead of freemium for higher-quality leads
                  </li>
                  <li className="text-sm text-muted">
                    Implement <strong>usage-based add-ons</strong> for enterprise features
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-text mb-4 flex items-center">
                  <Target className="h-5 w-5 text-primary mr-2" />
                  Implementation Tips
                </h3>
                <ul className="space-y-3">
                  <li className="text-sm text-muted">
                    A/B test pricing with <strong>10-20% of traffic</strong> to optimize conversion
                  </li>
                  <li className="text-sm text-muted">
                    Focus on <strong>value-based messaging</strong> rather than feature lists
                  </li>
                  <li className="text-sm text-muted">
                    Implement <strong>progressive profiling</strong> to capture upgrade signals
                  </li>
                  <li className="text-sm text-muted">
                    Monitor <strong>payment recovery</strong> and failed transaction rates closely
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

export default MonetizationAdvisor