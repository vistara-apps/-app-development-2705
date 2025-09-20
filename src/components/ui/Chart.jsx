import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const Chart = ({ data, type = 'line', height = 300, ...props }) => {
  const colors = {
    primary: '#2563eb',
    accent: '#16a34a',
    warning: '#d97706',
    danger: '#dc2626',
    muted: '#6b7280'
  }

  const formatTooltip = (value, name) => {
    if (typeof value === 'number' && value >= 1000) {
      return [`$${(value / 1000).toFixed(0)}K`, name]
    }
    return [typeof value === 'number' ? `$${value.toLocaleString()}` : value, name]
  }

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={formatTooltip} />
            <Bar dataKey="value" fill={colors.primary} radius={[4, 4, 0, 0]} />
          </BarChart>
        )
      
      case 'pie':
        const COLORS = [colors.primary, colors.accent, colors.warning, colors.danger]
        return (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        )
      
      default: // line
        return (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={formatTooltip} />
            <Line 
              type="monotone" 
              dataKey="best" 
              stroke="#16a34a" 
              strokeWidth={3} 
              dot={{ fill: '#16a34a', strokeWidth: 2, r: 4 }}
              name="Best Case"
            />
            <Line 
              type="monotone" 
              dataKey="mostLikely" 
              stroke={colors.primary} 
              strokeWidth={3} 
              dot={{ fill: colors.primary, strokeWidth: 2, r: 4 }}
              name="Most Likely"
            />
            <Line 
              type="monotone" 
              dataKey="worst" 
              stroke="#dc2626" 
              strokeWidth={3} 
              dot={{ fill: '#dc2626', strokeWidth: 2, r: 4 }}
              name="Worst Case"
            />
          </LineChart>
        )
    }
  }

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  )
}

export default Chart