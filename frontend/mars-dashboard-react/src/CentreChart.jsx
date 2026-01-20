import React from 'react'
import { FiTrendingUp, FiBarChart2, FiDownload } from 'react-icons/fi'
import marsLogo from './assets/mars logo.png'

const CentreChart = ({ dataRows, dark }) => {
  // Process data for chart
  const chartData = dataRows.map(centre => ({
    name: centre.center,
    medicare: centre.medicare,
    notMedicare: centre.notMedicare,
    frustrated: centre.frustrated,
    retirement: centre.retirement,
    urdu: centre.urdu,
    poa: centre.poa,
    total: centre.medicare + centre.notMedicare + centre.frustrated + centre.retirement + centre.urdu + centre.poa
  })).sort((a, b) => b.total - a.total)

  const maxValue = Math.max(...chartData.map(d => Math.max(d.medicare, d.notMedicare, d.frustrated, d.retirement, d.urdu, d.poa)))

  const categoryColors = {
    medicare: '#6366f1',
    notMedicare: '#8b5cf6', 
    frustrated: '#ec4899',
    retirement: '#f97316',
    urdu: '#22c55e',
    poa: '#14b8a6'
  }

  const categories = [
    { key: 'medicare', label: 'Medicare Card', color: categoryColors.medicare },
    { key: 'notMedicare', label: 'Not Have Medicare A & B', color: categoryColors.notMedicare },
    { key: 'frustrated', label: 'Frustrated', color: categoryColors.frustrated },
    { key: 'retirement', label: 'Retirement', color: categoryColors.retirement },
    { key: 'urdu', label: 'Urdu', color: categoryColors.urdu },
    { key: 'poa', label: 'POA/DM', color: categoryColors.poa }
  ]

  const handleDownloadChart = () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    canvas.width = 1600
    canvas.height = 1000
    
    // Load Mars logo
    const logoImg = new Image()
    logoImg.crossOrigin = 'anonymous'
    logoImg.onload = () => drawChart()
    logoImg.onerror = () => drawChart()
    logoImg.src = marsLogo
    
    const drawChart = () => {
      // Professional gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
      if (dark) {
        gradient.addColorStop(0, '#0c1426')
        gradient.addColorStop(0.3, '#1e293b')
        gradient.addColorStop(0.7, '#334155')
        gradient.addColorStop(1, '#475569')
      } else {
        gradient.addColorStop(0, '#ffffff')
        gradient.addColorStop(0.3, '#f8fafc')
        gradient.addColorStop(0.7, '#e2e8f0')
        gradient.addColorStop(1, '#cbd5e1')
      }
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      // Professional border
      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 4
      ctx.strokeRect(0, 0, canvas.width, canvas.height)
      
      // Header background with teal gradient
      const headerGradient = ctx.createLinearGradient(0, 0, canvas.width, 180)
      headerGradient.addColorStop(0, '#30C2AE')
      headerGradient.addColorStop(0.3, '#2ba393')
      headerGradient.addColorStop(0.7, '#26a085')
      headerGradient.addColorStop(1, '#1e7a6b')
      ctx.fillStyle = headerGradient
      ctx.fillRect(0, 0, canvas.width, 180)
      
      // Mars logo area
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'
      ctx.fillRect(40, 30, 120, 120)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
      ctx.lineWidth = 3
      ctx.strokeRect(40, 30, 120, 120)
      
      // Draw Mars logo
      if (logoImg.complete && logoImg.naturalWidth > 0) {
        ctx.drawImage(logoImg, 45, 35, 110, 110)
      } else {
        ctx.fillStyle = '#ffffff'
        ctx.font = 'bold 48px Arial'
        ctx.textAlign = 'center'
        ctx.fillText('🚀', 100, 80)
        ctx.font = 'bold 24px Arial'
        ctx.fillText('MARS', 100, 110)
        ctx.font = 'bold 16px Arial'
        ctx.fillText('BPO', 100, 130)
      }
      
      // Main title
      ctx.textAlign = 'left'
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 48px Arial'
      ctx.fillText('CENTRE PERFORMANCE ANALYTICS', 200, 60)
      
      // Subtitle
      ctx.font = '24px Arial'
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
      ctx.fillText('Violation Categories by Performance Centre', 200, 100)
      
      // Date
      ctx.textAlign = 'right'
      ctx.font = 'bold 20px Arial'
      ctx.fillText(`Generated: ${new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}`, canvas.width - 60, 60)
      
      // Legend
      const legendY = 220
      const legendItemWidth = 200
      const legendStartX = (canvas.width - (categories.length * legendItemWidth)) / 2
      
      categories.forEach((category, index) => {
        const x = legendStartX + index * legendItemWidth
        
        // Legend color box
        ctx.fillStyle = category.color
        ctx.fillRect(x, legendY, 20, 20)
        ctx.strokeStyle = dark ? '#ffffff' : '#000000'
        ctx.lineWidth = 1
        ctx.strokeRect(x, legendY, 20, 20)
        
        // Legend text
        ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
        ctx.font = 'bold 14px Arial'
        ctx.textAlign = 'left'
        ctx.fillText(category.label, x + 30, legendY + 15)
      })
      
      // Chart area
      const chartX = 100
      const chartY = 280
      const chartWidth = canvas.width - 200
      const chartHeight = 500
      
      // Chart background
      const chartBg = ctx.createLinearGradient(0, chartY, 0, chartY + chartHeight)
      if (dark) {
        chartBg.addColorStop(0, 'rgba(30, 41, 59, 0.8)')
        chartBg.addColorStop(1, 'rgba(17, 17, 19, 0.8)')
      } else {
        chartBg.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
        chartBg.addColorStop(1, 'rgba(248, 250, 252, 0.9)')
      }
      ctx.fillStyle = chartBg
      ctx.fillRect(chartX, chartY, chartWidth, chartHeight)
      
      // Chart border
      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 2
      ctx.strokeRect(chartX, chartY, chartWidth, chartHeight)
      
      // Y-axis labels and grid lines
      const ySteps = 10
      for (let i = 0; i <= ySteps; i++) {
        const y = chartY + chartHeight - (i / ySteps) * chartHeight
        const value = Math.round((i / ySteps) * maxValue)
        
        // Grid line
        ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(chartX, y)
        ctx.lineTo(chartX + chartWidth, y)
        ctx.stroke()
        
        // Y-axis label
        ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
        ctx.font = 'bold 12px Arial'
        ctx.textAlign = 'right'
        ctx.fillText(value.toString(), chartX - 10, y + 4)
      }
      
      // Draw bars
      const barWidth = chartWidth / chartData.length
      const barSpacing = barWidth * 0.1
      const actualBarWidth = barWidth - barSpacing
      
      chartData.forEach((centre, centreIndex) => {
        const x = chartX + centreIndex * barWidth + barSpacing / 2
        
        // Centre name
        ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
        ctx.font = 'bold 14px Arial'
        ctx.textAlign = 'center'
        ctx.save()
        ctx.translate(x + actualBarWidth / 2, chartY + chartHeight + 30)
        ctx.rotate(-Math.PI / 4)
        ctx.fillText(centre.name, 0, 0)
        ctx.restore()
        
        // Stack bars for each category
        let stackY = chartY + chartHeight
        
        categories.forEach((category) => {
          const value = centre[category.key]
          if (value > 0) {
            const barHeight = (value / maxValue) * chartHeight
            
            // Bar gradient
            const barGradient = ctx.createLinearGradient(0, stackY - barHeight, 0, stackY)
            barGradient.addColorStop(0, category.color)
            barGradient.addColorStop(1, category.color + '80')
            
            ctx.fillStyle = barGradient
            ctx.fillRect(x, stackY - barHeight, actualBarWidth, barHeight)
            
            // Bar border
            ctx.strokeStyle = category.color
            ctx.lineWidth = 2
            ctx.strokeRect(x, stackY - barHeight, actualBarWidth, barHeight)
            
            // Value label on bar
            if (barHeight > 20) {
              ctx.fillStyle = '#ffffff'
              ctx.font = 'bold 12px Arial'
              ctx.textAlign = 'center'
              ctx.fillText(value.toString(), x + actualBarWidth / 2, stackY - barHeight / 2 + 4)
            }
            
            stackY -= barHeight
          }
        })
      })
      
      // Footer
      const footerY = canvas.height - 80
      ctx.fillStyle = dark ? 'rgba(50, 201, 181, 0.1)' : 'rgba(50, 201, 181, 0.05)'
      ctx.fillRect(0, footerY, canvas.width, 80)
      
      ctx.font = '18px Arial'
      ctx.fillStyle = dark ? '#64748b' : '#475569'
      ctx.textAlign = 'center'
      ctx.fillText('Mars BPO - Performance Analytics Dashboard', canvas.width / 2, footerY + 30)
      ctx.font = '16px Arial'
      ctx.fillText('Confidential Performance Data - Internal Use Only', canvas.width / 2, footerY + 55)
      
      // Download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `mars-centre-performance-chart-${new Date().toISOString().split('T')[0]}.png`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      }, 'image/png', 1.0)
    }
    
    setTimeout(() => drawChart(), 100)
  }

  return (
    <div className="min-h-screen transition-all duration-500">
      <div className={`rounded-3xl backdrop-blur-xl border transition-all duration-500 shadow-2xl ${
        dark 
          ? 'bg-[#1a1a2e]/40 border-[#32C9B5]/30 shadow-[#32C9B5]/10' 
          : 'bg-white/95 border-[#32C9B5]/20 shadow-[#32C9B5]/15'
      }`}>
        {/* Professional Header */}
        <div className={`p-8 border-b transition-all duration-500 ${
          dark ? 'border-[#32C9B5]/30' : 'border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
                dark ? 'from-[#32C9B5] to-[#2ba393]' : 'from-[#32C9B5] to-[#26a896]'
              } flex items-center justify-center shadow-xl border-2 border-white p-2`}>
                <img 
                  src={marsLogo} 
                  alt="Mars Logo" 
                  className="w-full h-full object-contain rounded-lg filter brightness-110"
                />
              </div>
              <div>
                <h3 className={`text-3xl font-bold bg-gradient-to-r ${
                  dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
                } bg-clip-text text-transparent`}>
                  Centre Performance Analytics
                </h3>
                <p className={`text-lg mt-2 ${dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'}`}>
                  Violation categories breakdown by performance centre
                </p>
              </div>
            </div>
            
            {/* Download Chart Button */}
            <button
              onClick={handleDownloadChart}
              className={`flex items-center px-6 py-4 rounded-2xl border-2 font-semibold transition-all duration-300 shadow-lg hover:scale-105 ${
                dark
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 border-purple-600 text-white hover:from-purple-500 hover:to-purple-600 shadow-purple-600/20'
                  : 'bg-gradient-to-r from-purple-600 to-purple-700 border-purple-600 text-white hover:from-purple-500 hover:to-purple-600 shadow-purple-600/20'
              }`}
              title="Download Performance Chart"
            >
              <FiDownload className="w-5 h-5 mr-2" />
              Download Chart
            </button>
          </div>
        </div>

        {/* Chart Content */}
        <div className="p-8">
          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {categories.map((category) => (
              <div key={category.key} className="flex items-center space-x-2">
                <div 
                  className="w-4 h-4 rounded-sm border-2 border-white shadow-sm"
                  style={{ backgroundColor: category.color }}
                />
                <span className={`text-sm font-semibold ${
                  dark ? 'text-white' : 'text-[#111113]'
                }`}>
                  {category.label}
                </span>
              </div>
            ))}
          </div>

          {/* Chart Area */}
          <div className={`relative rounded-2xl p-8 ${
            dark 
              ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' 
              : 'bg-gradient-to-br from-white/80 to-[#f8fafc]/80 border border-[#32C9B5]/20'
          }`}>
            <div className="flex items-end justify-center space-x-4 h-96">
              {chartData.map((centre, index) => (
                <div key={centre.name} className="flex flex-col items-center space-y-2">
                  {/* Bar Stack */}
                  <div className="flex flex-col-reverse items-center h-80 w-16">
                    {categories.map((category) => {
                      const value = centre[category.key]
                      if (value === 0) return null
                      
                      const height = Math.max((value / maxValue) * 280, 8)
                      
                      return (
                        <div
                          key={category.key}
                          className="w-full rounded-sm shadow-lg border-2 border-white flex items-center justify-center transition-all duration-300 hover:scale-105"
                          style={{ 
                            backgroundColor: category.color,
                            height: `${height}px`,
                            minHeight: '8px'
                          }}
                        >
                          {height > 20 && (
                            <span className="text-white font-bold text-xs">
                              {value}
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                  
                  {/* Centre Name */}
                  <div className="text-center">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${
                      dark ? 'from-[#32C9B5] to-[#2ba393]' : 'from-[#32C9B5] to-[#26a896]'
                    } flex items-center justify-center shadow-lg border border-white mb-2`}>
                      <img 
                        src={marsLogo} 
                        alt="Mars Logo" 
                        className="w-5 h-5 object-contain rounded-full"
                      />
                    </div>
                    <span className={`text-sm font-bold ${
                      dark ? 'text-white' : 'text-[#111113]'
                    }`}>
                      {centre.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-xl ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Total Centres</p>
                  <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
                    dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
                  } bg-clip-text text-transparent drop-shadow-lg`}>
                    {chartData.length}
                  </p>
                </div>
                <FiBarChart2 className={`h-8 w-8 ${dark ? 'text-[#32C9B5]/60' : 'text-[#32C9B5]/40'}`} />
              </div>
            </div>
            
            <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-xl ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Total Violations</p>
                  <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
                    dark ? 'from-[#ef4444] to-[#f87171]' : 'from-[#dc2626] to-[#ef4444]'
                  } bg-clip-text text-transparent drop-shadow-lg`}>
                    {chartData.reduce((sum, centre) => sum + centre.total, 0)}
                  </p>
                </div>
                <FiTrendingUp className={`h-8 w-8 ${dark ? 'text-red-400/60' : 'text-red-600/40'}`} />
              </div>
            </div>
            
            <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-xl ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Highest Violations</p>
                  <p className={`text-2xl font-black mt-2 bg-gradient-to-r ${
                    dark ? 'from-[#f59e0b] to-[#fbbf24]' : 'from-[#d97706] to-[#f59e0b]'
                  } bg-clip-text text-transparent drop-shadow-lg`}>
                    {chartData[0]?.name || 'N/A'}
                  </p>
                </div>
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${
                  dark ? 'from-[#32C9B5] to-[#2ba393]' : 'from-[#32C9B5] to-[#26a896]'
                } flex items-center justify-center shadow-lg`}>
                  <img 
                    src={marsLogo} 
                    alt="Mars Logo" 
                    className="w-5 h-5 object-contain rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CentreChart
