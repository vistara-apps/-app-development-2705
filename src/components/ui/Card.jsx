import React from 'react'

const Card = ({ children, className = '', onClick }) => {
  return (
    <div 
      className={`
        bg-surface rounded-lg shadow-card p-6 border border-gray-100
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default Card