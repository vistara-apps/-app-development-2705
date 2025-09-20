import React from 'react'
import { Brain, CheckCircle } from 'lucide-react'
import Card from './Card'

const AIResponse = ({ title, content, variant = 'default' }) => {
  return (
    <Card className="border-l-4 border-l-accent bg-emerald-50">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="p-2 bg-accent rounded-full">
            <Brain className="h-5 w-5 text-white" />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-3">
            <CheckCircle className="h-4 w-4 text-accent" />
            <h3 className="font-semibold text-text">{title}</h3>
          </div>
          <div className="text-sm text-text leading-relaxed">
            {typeof content === 'string' ? (
              <p>{content}</p>
            ) : (
              content
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}

export default AIResponse