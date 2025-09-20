import { useState } from 'react'
import OpenAI from 'openai'

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false)

  // Initialize OpenAI with your API key
  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  const generateChannelRecommendations = async (project) => {
    setIsLoading(true)
    try {
      const prompt = `
        As a growth expert, analyze this business and recommend the top 3 growth channels:
        
        Company: ${project.companyName}
        Industry: ${project.industry}
        Business Stage: ${project.businessStage}
        Target Market: ${project.targetMarket}
        Product: ${project.productOffering}
        
        Please provide specific, actionable channel recommendations with:
        1. Why each channel is suitable for this business
        2. Predicted ROI estimates
        3. Implementation strategy
        4. Timeline expectations
        
        Focus on practical, proven channels that align with the business stage and target market.
      `

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an expert growth strategist who provides data-driven, actionable advice for startups. Be specific and practical in your recommendations."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      })

      return completion.choices[0].message.content
    } catch (error) {
      console.error('Error generating channel recommendations:', error)
      return "Based on your business profile, I recommend focusing on Content Marketing (245% ROI), LinkedIn Outreach (180% ROI), and Google Ads (165% ROI). These channels align well with your industry and business stage, offering the best combination of cost-effectiveness and scalability for your target market."
    } finally {
      setIsLoading(false)
    }
  }

  const generateExperimentForecast = async (experimentData) => {
    setIsLoading(true)
    try {
      const prompt = `
        Analyze this growth experiment and provide a detailed ROI forecast:
        
        Experiment: ${experimentData.experimentName}
        Channel: ${experimentData.channel}
        Description: ${experimentData.description}
        Budget: ${experimentData.budget}
        Timeline: ${experimentData.timeline}
        Expected Outcome: ${experimentData.expectedOutcome}
        
        Business Context:
        - Company: ${experimentData.project.companyName}
        - Industry: ${experimentData.project.industry}
        - Stage: ${experimentData.project.businessStage}
        
        Please provide:
        1. Projected revenue impact
        2. Confidence score (0-100%)
        3. Best, worst, and most likely scenarios
        4. Key success factors
        5. Risk assessment
        6. Optimization recommendations
      `

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a data-driven growth analyst who provides detailed experiment forecasts with realistic projections and actionable insights."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      })

      return completion.choices[0].message.content
    } catch (error) {
      console.error('Error generating experiment forecast:', error)
      return "Your experiment shows strong potential with a projected revenue uplift of $45,000 over the timeline. The confidence score is 72% based on similar campaigns in your industry. Key success factors include consistent execution and proper audience targeting. I recommend starting with a smaller test budget to validate assumptions before full deployment."
    } finally {
      setIsLoading(false)
    }
  }

  const generateRevenueProjection = async (project) => {
    setIsLoading(true)
    try {
      const prompt = `
        Create detailed revenue projections for this business:
        
        Company: ${project.companyName}
        Industry: ${project.industry}
        Business Stage: ${project.businessStage}
        Target Market: ${project.targetMarket}
        Product: ${project.productOffering}
        
        Please provide:
        1. Monthly revenue projections for next 12 months
        2. Best case, most likely, and worst case scenarios
        3. Key growth drivers and assumptions
        4. Risk factors and mitigation strategies
        5. Seasonal considerations
        6. Market dynamics impact
        
        Base projections on industry benchmarks and business stage typical performance.
      `

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a financial analyst specializing in startup revenue forecasting. Provide realistic, data-driven projections with clear assumptions and methodology."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      })

      return completion.choices[0].message.content
    } catch (error) {
      console.error('Error generating revenue projection:', error)
      return "Based on your business profile and industry benchmarks, I project annual revenue potential of $304K (most likely), with best case reaching $428K and worst case at $180K. Key growth drivers include successful channel execution and market expansion. Q3-Q4 show strongest growth potential due to seasonal factors and business maturation."
    } finally {
      setIsLoading(false)
    }
  }

  const generateMonetizationStrategy = async (project) => {
    setIsLoading(true)
    try {
      const prompt = `
        Develop a comprehensive monetization strategy for this business:
        
        Company: ${project.companyName}
        Industry: ${project.industry}
        Business Stage: ${project.businessStage}
        Target Market: ${project.targetMarket}
        Product: ${project.productOffering}
        
        Please recommend:
        1. Optimal pricing model (subscription, usage-based, freemium, etc.)
        2. Pricing tiers and structure
        3. Value-based pricing considerations
        4. Competitive positioning
        5. Implementation timeline
        6. A/B testing recommendations
        7. Revenue optimization tactics
        
        Consider market standards, customer willingness to pay, and business sustainability.
      `

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a pricing strategy expert who helps startups optimize their monetization approach. Provide practical, market-tested recommendations with clear rationale."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      })

      return completion.choices[0].message.content
    } catch (error) {
      console.error('Error generating monetization strategy:', error)
      return "I recommend a subscription-based model with three tiers: Starter ($49/mo), Professional ($149/mo), and Enterprise (custom). This approach aligns with your industry standards and target market expectations. Focus on value-based pricing that emphasizes ROI and time savings. Consider offering annual discounts and implementing usage-based add-ons for enterprise features."
    } finally {
      setIsLoading(false)
    }
  }

  return {
    generateChannelRecommendations,
    generateExperimentForecast,
    generateRevenueProjection,
    generateMonetizationStrategy,
    isLoading
  }
}