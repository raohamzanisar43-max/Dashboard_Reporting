import React, { useState, useEffect, useRef } from 'react'
import { Bar, Pie, Line, Doughnut } from 'react-chartjs-2'
import { Chart, BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend, PointElement, LineElement } from 'chart.js'
import { FiDownload, FiTrendingUp, FiBarChart2, FiPieChart } from 'react-icons/fi'
import marsLogo from './assets/mars logo.png'

// Custom plugin to display percentages on pie and doughnut charts
const percentagePlugin = {
  id: 'percentagePlugin',
  afterDatasetsDraw: (chart) => {
    const chartType = chart.config.type;
    if (chartType !== 'pie' && chartType !== 'doughnut') return;
    
    const { ctx, data } = chart;
    const meta = chart.getDatasetMeta(0);
    
    meta.data.forEach((arc, index) => {
      const value = data.datasets[0].data[index];
      const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
      const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
      
      if (percentage > 0) {
        const centerX = arc.x;
        const centerY = arc.y;
        const radius = arc.innerRadius || 0;
        const outerRadius = arc.outerRadius;
        const midRadius = radius + (outerRadius - radius) / 2;
        
        ctx.save();
        ctx.font = 'bold 14px system-ui';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 3;
        ctx.strokeText(`${percentage}%`, centerX, centerY);
        ctx.fillText(`${percentage}%`, centerX, centerY);
        ctx.restore();
      }
    });
  }
};

Chart.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend, PointElement, LineElement, percentagePlugin)

const AnalyticsReview = ({ dataRows, dark }) => {
  const chartRef = useRef(null)
  const [chartType, setChartType] = useState('bar')

  const handleDownloadReport = () => {
    // Create a canvas element for professional report
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    // Set canvas size for professional layout
    canvas.width = 2400
    canvas.height = 1600
    
    // Load Mars logo
    const logoImg = new Image()
    logoImg.crossOrigin = 'anonymous'
    logoImg.onload = () => {
      drawReport()
    }
    logoImg.onerror = () => {
      drawReport()
    }
    logoImg.src = marsLogo
    
    const drawReport = () => {
      // Professional gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
      if (dark) {
        gradient.addColorStop(0, '#0f172a')
        gradient.addColorStop(0.2, '#1e293b')
        gradient.addColorStop(0.5, '#334155')
        gradient.addColorStop(0.8, '#475569')
        gradient.addColorStop(1, '#64748b')
      } else {
        gradient.addColorStop(0, '#ffffff')
        gradient.addColorStop(0.2, '#f8fafc')
        gradient.addColorStop(0.5, '#f1f5f9')
        gradient.addColorStop(0.8, '#e2e8f0')
        gradient.addColorStop(1, '#cbd5e1')
      }
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      // Enhanced professional border with multiple layers
      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 6
      ctx.strokeRect(0, 0, canvas.width, canvas.height)
      
      // Inner decorative border
      ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.4)' : 'rgba(50, 201, 181, 0.3)'
      ctx.lineWidth = 2
      ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24)
      
      // Enhanced header background
      const headerGradient = ctx.createLinearGradient(0, 0, canvas.width, 200)
      headerGradient.addColorStop(0, '#0f766e')
      headerGradient.addColorStop(0.2, '#0d9488')
      headerGradient.addColorStop(0.5, '#14b8a6')
      headerGradient.addColorStop(0.8, '#2dd4bf')
      headerGradient.addColorStop(1, '#5eead4')
      ctx.fillStyle = headerGradient
      ctx.fillRect(0, 0, canvas.width, 200)
      
      // Header shadow
      const shadowGradient = ctx.createLinearGradient(0, 200, 0, 220)
      shadowGradient.addColorStop(0, 'rgba(0, 0, 0, 0.3)')
      shadowGradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = shadowGradient
      ctx.fillRect(0, 200, canvas.width, 20)
      
      // Mars logo area
      const logoAreaSize = 140
      const logoAreaX = 60
      const logoAreaY = 30
      
      // Logo background with gradient
      const logoAreaGradient = ctx.createRadialGradient(
        logoAreaX + logoAreaSize/2, logoAreaY + logoAreaSize/2, 0,
        logoAreaX + logoAreaSize/2, logoAreaY + logoAreaSize/2, logoAreaSize/2
      )
      logoAreaGradient.addColorStop(0, 'rgba(255, 255, 255, 0.25)')
      logoAreaGradient.addColorStop(1, 'rgba(255, 255, 255, 0.1)')
      ctx.fillStyle = logoAreaGradient
      
      // Rounded rectangle for logo area
      const radius = 20
      ctx.beginPath()
      ctx.moveTo(logoAreaX + radius, logoAreaY)
      ctx.lineTo(logoAreaX + logoAreaSize - radius, logoAreaY)
      ctx.quadraticCurveTo(logoAreaX + logoAreaSize, logoAreaY, logoAreaX + logoAreaSize, logoAreaY + radius)
      ctx.lineTo(logoAreaX + logoAreaSize, logoAreaY + logoAreaSize - radius)
      ctx.quadraticCurveTo(logoAreaX + logoAreaSize, logoAreaY + logoAreaSize, logoAreaX + logoAreaSize - radius, logoAreaY + logoAreaSize)
      ctx.lineTo(logoAreaX + radius, logoAreaY + logoAreaSize)
      ctx.quadraticCurveTo(logoAreaX, logoAreaY + logoAreaSize, logoAreaX, logoAreaY + logoAreaSize - radius)
      ctx.lineTo(logoAreaX, logoAreaY + radius)
      ctx.quadraticCurveTo(logoAreaX, logoAreaY, logoAreaX + radius, logoAreaY)
      ctx.closePath()
      ctx.fill()
      
      // Professional border
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'
      ctx.lineWidth = 3
      ctx.stroke()
      
      // Draw Mars logo with black color filter
      const logoSize = 120
      const logoX = logoAreaX + (logoAreaSize - logoSize) / 2
      const logoY = logoAreaY + (logoAreaSize - logoSize) / 2
      
      if (logoImg.complete && logoImg.naturalWidth > 0) {
        // Create a temporary canvas to apply black filter to the logo
        const tempCanvas = document.createElement('canvas')
        const tempCtx = tempCanvas.getContext('2d')
        tempCanvas.width = logoSize
        tempCanvas.height = logoSize
        
        // Draw the original logo
        tempCtx.drawImage(logoImg, 0, 0, logoSize, logoSize)
        
        // Apply black filter by getting image data and making it black
        const imageData = tempCtx.getImageData(0, 0, logoSize, logoSize)
        const data = imageData.data
        
        for (let i = 0; i < data.length; i += 4) {
          // If pixel is not transparent, make it black
          if (data[i + 3] > 0) {
            data[i] = 0     // Red
            data[i + 1] = 0 // Green  
            data[i + 2] = 0 // Blue
            // Keep alpha as is
          }
        }
        
        tempCtx.putImageData(imageData, 0, 0)
        
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)'
        ctx.shadowBlur = 8
        ctx.shadowOffsetX = 3
        ctx.shadowOffsetY = 3
        ctx.drawImage(tempCanvas, logoX, logoY)
        ctx.shadowColor = 'transparent'
        ctx.shadowBlur = 0
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 0
      } else {
        ctx.fillStyle = '#000000'  // Changed to black
        ctx.font = 'bold 48px Arial'
        ctx.textAlign = 'center'
        ctx.fillText('🚀', logoX + logoSize/2, logoY + 40)
        ctx.font = 'bold 28px Arial'
        ctx.fillText('MARS', logoX + logoSize/2, logoY + 75)
        ctx.font = 'bold 18px Arial'
        ctx.fillText('BPO', logoX + logoSize/2, logoY + 100)
      }
      
      // Main title - BLACK as requested
      ctx.textAlign = 'left'
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'  // Light shadow for black text
      ctx.font = 'bold 64px Arial'
      ctx.fillText('ANALYTICS PERFORMANCE REPORT', 242, 62)
      
      ctx.fillStyle = '#000000'  // Changed to black
      ctx.font = 'bold 64px Arial'
      ctx.fillText('ANALYTICS PERFORMANCE REPORT', 240, 60)
      
      // Subtitle - BLACK as requested
      ctx.font = '28px Arial'
      ctx.fillStyle = '#000000'  // Changed to black
      ctx.fillText('Comprehensive Performance Insights & Trends Analysis', 240, 100)
      
      // Date and stats
      ctx.textAlign = 'right'
      const statsX = canvas.width - 80
      
      ctx.fillStyle = '#000000'  // Changed to black
      ctx.font = 'bold 24px Arial'
      ctx.fillText(`Generated: ${new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}`, statsX, 60)
      
      ctx.font = 'bold 20px Arial'
      ctx.fillStyle = '#000000'  // Changed to black
      ctx.fillText(`📊 Total Reports: ${totalSum}`, statsX, 90)
      ctx.fillText(`🏢 Active Centers: ${dataRows.filter(r => totals[dataRows.indexOf(r)] > 0).length}`, statsX, 115)
      ctx.fillText(`📈 Average per Center: ${dataRows.length > 0 ? (totalSum / dataRows.length).toFixed(1) : 0}`, statsX, 140)
      
      // Professional dashboard cards section
      const cardsY = 250
      const cardsHeight = 120
      drawDashboardCards(ctx, 100, cardsY, canvas.width - 200, cardsHeight)
      
      // Chart area background - larger for better visualization
      const chartY = 390  // Moved down to accommodate cards
      const chartHeight = 900
      const chartBg = ctx.createLinearGradient(0, chartY, 0, chartY + chartHeight)
      chartBg.addColorStop(0, dark ? 'rgba(26, 26, 46, 0.8)' : 'rgba(255, 255, 255, 0.9)')
      chartBg.addColorStop(1, dark ? 'rgba(17, 17, 19, 0.6)' : 'rgba(248, 250, 252, 0.8)')
      ctx.fillStyle = chartBg
      ctx.fillRect(80, chartY, canvas.width - 160, chartHeight)
      
      // Chart border
      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 3
      ctx.strokeRect(80, chartY, canvas.width - 160, chartHeight)
      
      // Remove the chart title and subtitle to clean up the background
      // The legend and data visualization speak for themselves
      
      // Draw chart data visualization
      drawChartVisualization(ctx, chartY + 120, chartHeight - 170)
      
      // Footer
      const footerY = canvas.height - 160
      const footerHeight = 160
      
      const footerGradient = ctx.createLinearGradient(0, footerY, 0, footerY + footerHeight)
      if (dark) {
        footerGradient.addColorStop(0, '#0f172a')
        footerGradient.addColorStop(0.5, '#1e293b')
        footerGradient.addColorStop(1, '#334155')
      } else {
        footerGradient.addColorStop(0, '#f8fafc')
        footerGradient.addColorStop(0.5, '#f1f5f9')
        footerGradient.addColorStop(1, '#e2e8f0')
      }
      ctx.fillStyle = footerGradient
      ctx.fillRect(0, footerY, canvas.width, footerHeight)
      
      // Footer border
      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(0, footerY)
      ctx.lineTo(canvas.width, footerY)
      ctx.stroke()
      
      // Company branding
      ctx.textAlign = 'center'
      ctx.fillStyle = dark ? '#32C9B5' : '#1e293b'
      ctx.font = 'bold 48px Arial'
      ctx.shadowColor = dark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.9)'
      ctx.shadowBlur = 5
      ctx.shadowOffsetX = 3
      ctx.shadowOffsetY = 3
      ctx.fillText('MARS BPO', canvas.width / 2, footerY + 60)
      
      ctx.shadowColor = 'transparent'
      ctx.shadowBlur = 0
      ctx.shadowOffsetX = 0
      ctx.shadowOffsetY = 0
      
      ctx.font = 'bold 28px Arial'
      ctx.fillStyle = dark ? '#64748b' : '#475569'
      ctx.fillText('Analytics Performance Dashboard', canvas.width / 2, footerY + 95)
      
      ctx.font = 'bold 24px Arial'
      ctx.fillText('📋 CONFIDENTIAL REPORT', canvas.width / 2, footerY + 125)
      
      // Download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `mars-analytics-performance-report-${new Date().toISOString().split('T')[0]}.png`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      }, 'image/png', 1.0)
    }
    
    const drawChartVisualization = (ctx, startY, availableHeight) => {
      const chartWidth = canvas.width - 200
      const chartX = 100
      
      if (chartType === 'bar') {
        drawBarChart(ctx, chartX, startY, chartWidth, availableHeight)
      } else if (chartType === 'pie' || chartType === 'doughnut') {
        drawPieChart(ctx, chartX, startY, chartWidth, availableHeight)
      } else if (chartType === 'line') {
        drawLineChart(ctx, chartX, startY, chartWidth, availableHeight)
      }
    }
    
    const drawBarChart = (ctx, x, y, width, height) => {
      const categories = ['medicare', 'notMedicare', 'frustrated', 'retirement', 'urdu', 'poa']
      const categoryLabels = ['Medicare Card', 'Not Have Medicare A & B', 'Frustrated', 'Retirement', 'Urdu', 'POA/DM']
      const categoryColorsArray = ['#6366F1', '#2EC0AD', '#EC4899', '#FF925B', '#835738', '#FF0808']
      
      const barGroupWidth = (width - 200) / sortedDataRows.length
      const barWidth = Math.min(40, (barGroupWidth - 20) / categories.length) // Reduced bar width
      const maxValue = Math.max(...sortedDataRows.flatMap(row => 
        categories.map(cat => row[cat])
      ))
      
      // Draw professional legend with more space
      drawLegend(ctx, x, y - 140, categoryLabels, categoryColorsArray)
      
      sortedDataRows.forEach((row, centerIndex) => {
        const groupX = x + 100 + (centerIndex * barGroupWidth)
        
        // Calculate the actual center of the bar group based on visible bars
        let minBarX = groupX + 1000  // Start with a large number
        let maxBarX = groupX - 1000  // Start with a small number
        let hasVisibleBars = false
        
        categories.forEach((category, catIndex) => {
          const value = row[category]
          if (value > 0) {
            hasVisibleBars = true
            const barX = groupX + (catIndex * (barWidth + 5))
            minBarX = Math.min(minBarX, barX)
            maxBarX = Math.max(maxBarX, barX + barWidth)
            
            const barHeight = (value / maxValue) * (height - 150)
            const barY = y + height - barHeight - 80
            
            // Professional bar with gradient and shadow
            const barGradient = ctx.createLinearGradient(barX, barY, barX, barY + barHeight)
            barGradient.addColorStop(0, categoryColorsArray[catIndex])
            barGradient.addColorStop(0.5, categoryColorsArray[catIndex] + 'CC')
            barGradient.addColorStop(1, categoryColorsArray[catIndex] + '80')
            
            // Shadow effect
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)'
            ctx.shadowBlur = 4
            ctx.shadowOffsetX = 2
            ctx.shadowOffsetY = 2
            
            ctx.fillStyle = barGradient
            ctx.fillRect(barX, barY, barWidth, barHeight)
            
            // Reset shadow
            ctx.shadowColor = 'transparent'
            ctx.shadowBlur = 0
            ctx.shadowOffsetX = 0
            ctx.shadowOffsetY = 0
            
            // Professional bar border
            ctx.strokeStyle = categoryColorsArray[catIndex]
            ctx.lineWidth = 2
            ctx.strokeRect(barX, barY, barWidth, barHeight)
            
            // Value on top of bar - bold black for all
            ctx.fillStyle = '#000000'  // Bold black text for all values
            ctx.font = 'bold 18px Arial'  // Larger font for better visibility
            ctx.textAlign = 'center'
            
            if (barHeight > 35) {
              // White background circle for contrast on colored bars
              ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
              ctx.beginPath()
              ctx.arc(barX + barWidth/2, barY + 20, 12, 0, 2 * Math.PI)
              ctx.fill()
              
              // Black text on white background
              ctx.fillStyle = '#000000'
              ctx.fillText(value, barX + barWidth/2, barY + 25)
            } else {
              // Value above bar with white background for contrast
              ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'
              ctx.beginPath()
              ctx.arc(barX + barWidth/2, barY - 15, 14, 0, 2 * Math.PI)
              ctx.fill()
              
              // Black border for definition
              ctx.strokeStyle = '#000000'
              ctx.lineWidth = 1
              ctx.stroke()
              
              // Bold black text
              ctx.fillStyle = '#000000'
              ctx.font = 'bold 16px Arial'
              ctx.fillText(value, barX + barWidth/2, barY - 10)
            }
          }
        })
        
        // Only draw center name and total if there are visible bars
        if (hasVisibleBars) {
          // Calculate the true center of visible bars
          const trueCenterX = (minBarX + maxBarX) / 2
          
          // Center name below bars - properly aligned under the actual bar group
          ctx.fillStyle = '#000000'  // Bold black text
          ctx.font = 'bold 18px Arial'
          ctx.textAlign = 'center'
          ctx.fillText(row.center, trueCenterX, y + height - 35)
          
          // Total value for center - much more bold and darker
          ctx.font = 'bold 22px Arial'  // Increased font size for better visibility
          ctx.fillStyle = '#000000'  // Changed to bold black for maximum visibility
          
          // Add white background for better contrast
          const totalText = `Total: ${totals[centerIndex]}`
          const textWidth = ctx.measureText(totalText).width
          
          // White background for contrast
          ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'
          ctx.fillRect(trueCenterX - textWidth/2 - 8, y + height - 30, textWidth + 16, 25)
          
          // Black border for definition
          ctx.strokeStyle = '#000000'
          ctx.lineWidth = 2
          ctx.strokeRect(trueCenterX - textWidth/2 - 8, y + height - 30, textWidth + 16, 25)
          
          // Bold black text
          ctx.fillStyle = '#000000'
          ctx.font = 'bold 22px Arial'
          ctx.textAlign = 'center'
          ctx.fillText(totalText, trueCenterX, y + height - 10)
        }
        
        // Add professional separator lines to frame each centre's bars
        if (centerIndex < sortedDataRows.length - 1) {  // Don't draw line after last centre
          const separatorX = groupX + barGroupWidth  // Position at the end of current centre's group
          
          // More visible separator line
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)'  // Darker for better visibility
          ctx.lineWidth = 2  // Thicker line for better visibility
          ctx.setLineDash([])  // Solid line
          ctx.beginPath()
          ctx.moveTo(separatorX, y + 50)  // Start from top of chart area
          ctx.lineTo(separatorX, y + height - 80)  // End at bottom of chart area
          ctx.stroke()
        }
        
        // Add left border for first centre to complete the framing
        if (centerIndex === 0) {
          const leftBorderX = groupX  // Position at the start of first centre's group
          
          // More visible left border line
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)'  // Darker for better visibility
          ctx.lineWidth = 2  // Thicker line for better visibility
          ctx.setLineDash([])  // Solid line
          ctx.beginPath()
          ctx.moveTo(leftBorderX, y + 50)  // Start from top of chart area
          ctx.lineTo(leftBorderX, y + height - 80)  // End at bottom of chart area
          ctx.stroke()
        }
      })
      
      // Draw Y-axis with grid lines
      drawYAxis(ctx, x + 50, y + 50, height - 150, maxValue)
    }
    
    const drawPieChart = (ctx, x, y, width, height) => {
      const centerX = x + width / 2
      const centerY = y + height / 2
      const radius = Math.min(width, height) / 3
      
      let currentAngle = -Math.PI / 2
      
      sortedDataRows.forEach((row, index) => {
        const total = totals[index]
        const sliceAngle = (total / totalSum) * 2 * Math.PI
        
        // Draw slice
        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle)
        ctx.closePath()
        
        ctx.fillStyle = centerColors[index % centerColors.length]
        ctx.fill()
        
        ctx.strokeStyle = dark ? '#1e293b' : '#ffffff'
        ctx.lineWidth = 3
        ctx.stroke()
        
        // Label
        const labelAngle = currentAngle + sliceAngle / 2
        const labelX = centerX + Math.cos(labelAngle) * (radius + 50)
        const labelY = centerY + Math.sin(labelAngle) * (radius + 50)
        
        ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
        ctx.font = 'bold 16px Arial'
        ctx.textAlign = 'center'
        ctx.fillText(row.center, labelX, labelY)
        ctx.fillText(total, labelX, labelY + 20)
        
        currentAngle += sliceAngle
      })
    }
    
    const drawLineChart = (ctx, x, y, width, height) => {
      if (sortedDataRows.length === 0) return
      const pointCount = sortedDataRows.length
      const pointSpacing = pointCount === 1 ? 0 : (width - 100) / (pointCount - 1)
      const maxValue = Math.max(...totals)
      
      // Draw grid lines
      ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.2)' : 'rgba(17, 17, 19, 0.1)'
      ctx.lineWidth = 1
      
      for (let i = 0; i <= 5; i++) {
        const gridY = y + 50 + (i * (height - 100) / 5)
        ctx.beginPath()
        ctx.moveTo(x + 50, gridY)
        ctx.lineTo(x + width - 50, gridY)
        ctx.stroke()
      }
      
      // Prepare points with their positions and totals
      const points = sortedDataRows.map((row, index) => {
        const total = totals[index]
        const normalized = maxValue > 0 ? (total / maxValue) : 0
        const pointX = x + 50 + (index * pointSpacing)
        const pointY = y + height - 50 - (normalized * (height - 100))
        return { pointX, pointY, total, center: row.center }
      })

      // Draw colored segments based on value
      ctx.lineWidth = 4
      points.forEach((point, index) => {
        if (index === 0) return
        const prev = points[index - 1]
        ctx.beginPath()
        ctx.moveTo(prev.pointX, prev.pointY)
        ctx.lineTo(point.pointX, point.pointY)
        ctx.strokeStyle = getValueColor(prev.total)
        ctx.stroke()
      })

      // Draw points and labels
      points.forEach(({ pointX, pointY, total, center }) => {
        // Draw point
        ctx.fillStyle = getValueColor(total)
        ctx.beginPath()
        ctx.arc(pointX, pointY, 8, 0, 2 * Math.PI)
        ctx.fill()
        
        // Point border
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 3
        ctx.stroke()
        
        // Value label
        ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
        ctx.font = 'bold 16px Arial'
        ctx.textAlign = 'center'
        ctx.fillText(total, pointX, pointY - 20)
        
        // Center name
        ctx.fillText(center, pointX, y + height - 20)
      })
    }
    
    const drawLegend = (ctx, x, y, labels, colors) => {
      const legendWidth = canvas.width - 200
      const legendHeight = 100  // Increased height for better spacing
      
      // Legend background
      const legendBg = ctx.createLinearGradient(x, y, x, y + legendHeight)
      legendBg.addColorStop(0, dark ? 'rgba(26, 26, 46, 0.95)' : 'rgba(255, 255, 255, 0.98)')
      legendBg.addColorStop(1, dark ? 'rgba(17, 17, 19, 0.9)' : 'rgba(248, 250, 252, 0.95)')
      ctx.fillStyle = legendBg
      ctx.fillRect(x, y, legendWidth, legendHeight)
      
      // Legend border
      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 3
      ctx.strokeRect(x, y, legendWidth, legendHeight)
      
      // Legend title
      ctx.fillStyle = '#000000'  // Bold black text
      ctx.font = 'bold 22px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('CATEGORY LEGEND', x + legendWidth/2, y + 25)
      
      // Draw legend items in two rows for better spacing
      const itemsPerRow = 3
      const itemWidth = legendWidth / itemsPerRow
      const rowHeight = 35
      
      labels.forEach((label, index) => {
        const row = Math.floor(index / itemsPerRow)
        const col = index % itemsPerRow
        const itemX = x + (col * itemWidth) + 30
        const itemY = y + 40 + (row * rowHeight)
        
        // Color box - larger and more prominent
        ctx.fillStyle = colors[index]
        ctx.fillRect(itemX, itemY, 25, 18)
        ctx.strokeStyle = '#000000'  // Black border
        ctx.lineWidth = 2
        ctx.strokeRect(itemX, itemY, 25, 18)
        
        // Label text - bold black
        ctx.fillStyle = '#000000'  // Bold black text
        ctx.font = 'bold 14px Arial'
        ctx.textAlign = 'left'
        
        // Handle long text with better wrapping
        const maxWidth = itemWidth - 40
        if (label === 'Not Have Medicare A & B') {
          // Special handling for the longest label
          ctx.fillText('Not Have Medicare', itemX + 35, itemY + 8)
          ctx.fillText('A & B', itemX + 35, itemY + 22)
        } else if (label.length > 15) {
          const words = label.split(' ')
          if (words.length > 1) {
            const firstLine = words.slice(0, Math.ceil(words.length/2)).join(' ')
            const secondLine = words.slice(Math.ceil(words.length/2)).join(' ')
            ctx.fillText(firstLine, itemX + 35, itemY + 8)
            ctx.fillText(secondLine, itemX + 35, itemY + 22)
          } else {
            ctx.fillText(label, itemX + 35, itemY + 15)
          }
        } else {
          ctx.fillText(label, itemX + 35, itemY + 15)
        }
      })
    }
    
    const drawYAxis = (ctx, x, y, height, maxValue) => {
      // Y-axis line
      ctx.strokeStyle = dark ? '#64748b' : '#475569'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x, y + height)
      ctx.stroke()
      
      // Grid lines and labels
      const steps = 5
      for (let i = 0; i <= steps; i++) {
        const value = (maxValue / steps) * (steps - i)
        const gridY = y + (i * height / steps)
        
        // Grid line
        ctx.strokeStyle = dark ? 'rgba(100, 116, 139, 0.3)' : 'rgba(71, 85, 105, 0.2)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x, gridY)
        ctx.lineTo(x + canvas.width - 300, gridY)
        ctx.stroke()
        
        // Value label - bold black
        ctx.fillStyle = '#000000'  // Bold black text
        ctx.font = 'bold 16px Arial'
        ctx.textAlign = 'right'
        ctx.fillText(Math.round(value), x - 10, gridY + 5)
      }
      
      // Y-axis title - bold black
      ctx.save()
      ctx.translate(x - 50, y + height/2)
      ctx.rotate(-Math.PI/2)
      ctx.fillStyle = '#000000'  // Bold black text
      ctx.font = 'bold 18px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Number of Bad Reports', 0, 0)
      ctx.restore()
    }
    
    const drawDashboardCards = (ctx, x, y, width, height) => {
      const cardWidth = (width - 60) / 3  // 3 cards with spacing
      const cardHeight = height - 20
      const cardSpacing = 20
      
      const cards = [
        {
          title: 'Total Reports',
          value: totalSum,
          icon: '📊',
          color: '#6366f1'
        },
        {
          title: 'Active Centers',
          value: dataRows.filter(r => totals[dataRows.indexOf(r)] > 0).length,
          icon: '🏢',
          color: '#22c55e'
        },
        {
          title: 'Avg per Center',
          value: dataRows.length > 0 ? (totalSum / dataRows.length).toFixed(1) : '0',
          icon: '📈',
          color: '#f97316'
        }
      ]
      
      cards.forEach((card, index) => {
        const cardX = x + (index * (cardWidth + cardSpacing))
        const cardY = y + 10
        
        // Enhanced card background with professional gradient
        const cardGradient = ctx.createLinearGradient(cardX, cardY, cardX + cardWidth, cardY + cardHeight)
        
        // Different gradient for each card based on its color
        if (index === 0) { // Total Incidents - Blue gradient
          cardGradient.addColorStop(0, 'rgba(99, 102, 241, 0.15)')
          cardGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)')
          cardGradient.addColorStop(1, 'rgba(99, 102, 241, 0.1)')
        } else if (index === 1) { // Active Centers - Green gradient
          cardGradient.addColorStop(0, 'rgba(34, 197, 94, 0.15)')
          cardGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)')
          cardGradient.addColorStop(1, 'rgba(34, 197, 94, 0.1)')
        } else { // Avg per Center - Orange gradient
          cardGradient.addColorStop(0, 'rgba(249, 115, 22, 0.15)')
          cardGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)')
          cardGradient.addColorStop(1, 'rgba(249, 115, 22, 0.1)')
        }
        
        ctx.fillStyle = cardGradient
        
        // Rounded rectangle for card
        const radius = 12
        ctx.beginPath()
        ctx.moveTo(cardX + radius, cardY)
        ctx.lineTo(cardX + cardWidth - radius, cardY)
        ctx.quadraticCurveTo(cardX + cardWidth, cardY, cardX + cardWidth, cardY + radius)
        ctx.lineTo(cardX + cardWidth, cardY + cardHeight - radius)
        ctx.quadraticCurveTo(cardX + cardWidth, cardY + cardHeight, cardX + cardWidth - radius, cardY + cardHeight)
        ctx.lineTo(cardX + radius, cardY + cardHeight)
        ctx.quadraticCurveTo(cardX, cardY + cardHeight, cardX, cardY + cardHeight - radius)
        ctx.lineTo(cardX, cardY + radius)
        ctx.quadraticCurveTo(cardX, cardY, cardX + radius, cardY)
        ctx.closePath()
        ctx.fill()
        
        // Enhanced card border with gradient
        const borderGradient = ctx.createLinearGradient(cardX, cardY, cardX + cardWidth, cardY)
        borderGradient.addColorStop(0, card.color + '80')
        borderGradient.addColorStop(0.5, card.color)
        borderGradient.addColorStop(1, card.color + '80')
        ctx.strokeStyle = borderGradient
        ctx.lineWidth = 4
        ctx.stroke()
        
        // Inner border for depth
        ctx.strokeStyle = card.color + '30'
        ctx.lineWidth = 1
        const innerRadius = radius - 2
        ctx.beginPath()
        ctx.moveTo(cardX + innerRadius + 2, cardY + 2)
        ctx.lineTo(cardX + cardWidth - innerRadius - 2, cardY + 2)
        ctx.quadraticCurveTo(cardX + cardWidth - 2, cardY + 2, cardX + cardWidth - 2, cardY + innerRadius + 2)
        ctx.lineTo(cardX + cardWidth - 2, cardY + cardHeight - innerRadius - 2)
        ctx.quadraticCurveTo(cardX + cardWidth - 2, cardY + cardHeight - 2, cardX + cardWidth - innerRadius - 2, cardY + cardHeight - 2)
        ctx.lineTo(cardX + innerRadius + 2, cardY + cardHeight - 2)
        ctx.quadraticCurveTo(cardX + 2, cardY + cardHeight - 2, cardX + 2, cardY + cardHeight - innerRadius - 2)
        ctx.lineTo(cardX + 2, cardY + innerRadius + 2)
        ctx.quadraticCurveTo(cardX + 2, cardY + 2, cardX + innerRadius + 2, cardY + 2)
        ctx.closePath()
        ctx.stroke()
        
        // Card shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.1)'
        ctx.shadowBlur = 8
        ctx.shadowOffsetX = 2
        ctx.shadowOffsetY = 2
        
        // Enhanced icon circle background with gradient
        const iconSize = 45  // Slightly larger
        const iconX = cardX + 20
        const iconY = cardY + 15
        
        // Icon background gradient
        const iconGradient = ctx.createRadialGradient(
          iconX + iconSize/2, iconY + iconSize/2, 0,
          iconX + iconSize/2, iconY + iconSize/2, iconSize/2
        )
        iconGradient.addColorStop(0, card.color + '30')
        iconGradient.addColorStop(0.7, card.color + '20')
        iconGradient.addColorStop(1, card.color + '10')
        
        ctx.fillStyle = iconGradient
        ctx.beginPath()
        ctx.arc(iconX + iconSize/2, iconY + iconSize/2, iconSize/2, 0, 2 * Math.PI)
        ctx.fill()
        
        // Enhanced icon border with shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)'
        ctx.shadowBlur = 4
        ctx.shadowOffsetX = 1
        ctx.shadowOffsetY = 1
        
        ctx.strokeStyle = card.color
        ctx.lineWidth = 3
        ctx.stroke()
        
        // Reset shadow after each element
        ctx.shadowColor = 'transparent'
        ctx.shadowBlur = 0
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 0
        
        // Icon with enhanced styling
        ctx.fillStyle = card.color
        ctx.font = 'bold 26px Arial'  // Slightly larger
        ctx.textAlign = 'center'
        ctx.fillText(card.icon, iconX + iconSize/2, iconY + iconSize/2 + 9)
        
        // Card title with enhanced styling
        ctx.fillStyle = '#000000'  // Bold black title
        ctx.font = 'bold 18px Arial'  // Slightly larger
        ctx.textAlign = 'left'
        ctx.fillText(card.title, iconX + iconSize + 20, iconY + 18)
        
        // Card value - BOLD BLACK as requested
        ctx.fillStyle = '#000000'  // Bold black numbers as requested
        ctx.font = 'bold 36px Arial'  // Larger and bolder
        
        // Add subtle shadow to numbers for depth
        ctx.shadowColor = 'rgba(0, 0, 0, 0.1)'
        ctx.shadowBlur = 2
        ctx.shadowOffsetX = 1
        ctx.shadowOffsetY = 1
        
        ctx.fillText(card.value.toString(), iconX + iconSize + 20, iconY + 55)
        
        // Enhanced decorative elements
        // Bottom accent line with gradient
        const accentGradient = ctx.createLinearGradient(cardX + 15, cardY + cardHeight - 15, cardX + cardWidth - 15, cardY + cardHeight - 15)
        accentGradient.addColorStop(0, 'transparent')
        accentGradient.addColorStop(0.2, card.color + '60')
        accentGradient.addColorStop(0.8, card.color + '60')
        accentGradient.addColorStop(1, 'transparent')
        
        ctx.strokeStyle = accentGradient
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(cardX + 15, cardY + cardHeight - 12)
        ctx.lineTo(cardX + cardWidth - 15, cardY + cardHeight - 12)
        ctx.stroke()
        
        // Small corner accent
        ctx.fillStyle = card.color + '40'
        ctx.beginPath()
        ctx.moveTo(cardX + cardWidth - 20, cardY + 5)
        ctx.lineTo(cardX + cardWidth - 5, cardY + 5)
        ctx.lineTo(cardX + cardWidth - 5, cardY + 20)
        ctx.closePath()
        ctx.fill()
      })
    }
    
    setTimeout(() => drawReport(), 100)
  }

  // Sort dataRows by total (highest first) for display
  const sortedDataRows = [...dataRows].sort((a, b) => {
    const totalA = a.medicare + a.notMedicare + a.frustrated + a.retirement + a.urdu + a.poa
    const totalB = b.medicare + b.notMedicare + b.frustrated + b.retirement + b.urdu + b.poa
    return totalB - totalA
  })

  const totals = sortedDataRows.map(r => (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa))
  const totalSum = totals.reduce((a,b)=>a+b,0)
  const maxTotalForLine = totals.length > 0 ? Math.max(...totals) : 0

  const getValueColor = (value) => {
    // No data or all zeros: default to green
    if (maxTotalForLine === 0) return '#22c55e'

    // Zero total should always be green
    if (value === 0) return '#22c55e'

    const ratio = value / maxTotalForLine

    // Highest stats
    if (ratio >= 0.8) return '#ef4444' // red

    // Bit lower than highest
    if (ratio >= 0.5) return '#fb923c' // orange

    // More low but still active
    if (ratio >= 0.2) return '#eab308' // yellow

    // Very low or near zero
    return '#22c55e' // green
  }

  // Professional color palette
  const centerColors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316',
    '#eab308', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6'
  ]

  const categoryColors = {
    medicare: '#6366F1',
    notMedicare: '#2EC0AD', 
    frustrated: '#EC4899',
    retirement: '#FF925B',
    urdu: '#835738',
    poa: '#FF0808'
  }

  // Bar chart data for categories
  const barData = {
    labels: sortedDataRows.map(r=>r.center),
    datasets: [
      { 
        label: 'Medicare Card', 
        data: sortedDataRows.map(r=>r.medicare),
        backgroundColor: categoryColors.medicare,
        borderColor: categoryColors.medicare,
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: '#4f46e5'
      },
      { 
        label: 'Not Have Medicare A & B', 
        data: sortedDataRows.map(r=>r.notMedicare),
        backgroundColor: categoryColors.notMedicare,
        borderColor: categoryColors.notMedicare,
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: '#7c3aed'
      },
      { 
        label: 'Frustrated', 
        data: sortedDataRows.map(r=>r.frustrated),
        backgroundColor: categoryColors.frustrated,
        borderColor: categoryColors.frustrated,
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: '#db2777'
      },
      { 
        label: 'Retirement', 
        data: sortedDataRows.map(r=>r.retirement),
        backgroundColor: categoryColors.retirement,
        borderColor: categoryColors.retirement,
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: '#ea580c'
      },
      { 
        label: 'Urdu', 
        data: sortedDataRows.map(r=>r.urdu),
        backgroundColor: categoryColors.urdu,
        borderColor: categoryColors.urdu,
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: '#16a34a'
      },
      { 
        label: 'POA/DM', 
        data: sortedDataRows.map(r=>r.poa),
        backgroundColor: categoryColors.poa,
        borderColor: categoryColors.poa,
        borderWidth: 2,
        borderRadius: 6,
        hoverBackgroundColor: '#0d9488'
      }
    ]
  }

  // Pie chart data for centers
  const pieData = {
    labels: sortedDataRows.map(r=>r.center),
    datasets: [{ 
      data: totals, 
      label: 'Total per Center',
      backgroundColor: sortedDataRows.map((_, i) => centerColors[i % centerColors.length]),
      borderColor: dark ? '#1e293b' : '#ffffff',
      borderWidth: 3,
      hoverOffset: 12,
      hoverBorderWidth: 4
    }]
  }

  // Line chart for trends (separate line per center across categories)
  const lineCategoryKeys = ['medicare', 'notMedicare', 'frustrated', 'retirement', 'urdu', 'poa']
  const lineCategoryLabels = ['Medicare Card', 'Not Have Medicare A & B', 'Frustrated', 'Retirement', 'Urdu', 'POA/DM']

  const lineData = {
    labels: lineCategoryLabels,
    datasets: sortedDataRows.map((row, index) => {
      const total = totals[index]
      const color = getValueColor(total)
      return {
        label: row.center,
        data: lineCategoryKeys.map(key => row[key]),
        borderColor: color,
        backgroundColor: dark ? `${color}33` : `${color}40`,
        borderWidth: 3,
        pointBackgroundColor: color,
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.4,
        fill: false
      }
    })
  }

  // Doughnut chart for categories
  const doughnutData = {
    labels: ['Medicare Card', 'Not Have Medicare A & B', 'Frustrated', 'Retirement', 'Urdu', 'POA/DM'],
    datasets: [{
      data: [
        dataRows.reduce((sum, r) => sum + r.medicare, 0),
        dataRows.reduce((sum, r) => sum + r.notMedicare, 0),
        dataRows.reduce((sum, r) => sum + r.frustrated, 0),
        dataRows.reduce((sum, r) => sum + r.retirement, 0),
        dataRows.reduce((sum, r) => sum + r.urdu, 0),
        dataRows.reduce((sum, r) => sum + r.poa, 0)
      ],
      backgroundColor: Object.values(categoryColors),
      borderColor: dark ? '#1e293b' : '#ffffff',
      borderWidth: 3,
      hoverOffset: 10
    }]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: dark ? '#32C9B5' : '#111113',
          font: { size: 14, weight: '600' },
          padding: 20,
          usePointStyle: true,
          pointStyle: 'rectRounded'
        }
      },
      tooltip: {
        backgroundColor: dark ? '#1a1a2e' : '#ffffff',
        titleColor: dark ? '#32C9B5' : '#111113',
        bodyColor: dark ? '#ffffff' : '#111113',
        borderColor: dark ? '#32C9B5' : '#111113',
        borderWidth: 2,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.parsed.y}`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: { 
          color: dark ? 'rgba(50, 201, 181, 0.1)' : 'rgba(17, 17, 19, 0.1)',
          drawBorder: false
        },
        ticks: { 
          color: dark ? '#32C9B5' : '#111113',
          font: { size: 12, weight: '600' },
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: dark ? '#334155' : '#f1f5f9',
          drawBorder: false
        },
        ticks: {
          color: dark ? '#cbd5e1' : '#475569',
          font: {
            size: 12,
            weight: '600'
          },
          precision: 0,
          callback: function(value) {
            return Number.isInteger(value) ? value : '';
          }
        }
      }
    }
  }

  const getChart = () => {
    switch(chartType) {
      case 'bar': return <Bar data={barData} options={chartOptions} />
      case 'pie': return <Pie data={pieData} options={chartOptions} />
      case 'line': return <Line data={lineData} options={chartOptions} />
      case 'doughnut': return <Doughnut data={doughnutData} options={chartOptions} />
      default: return <Bar data={barData} options={chartOptions} />
    }
  }

  return (
    <div className="min-h-screen transition-all duration-500">
      <div className={`rounded-3xl backdrop-blur-xl border transition-all duration-500 shadow-2xl ${
        dark 
          ? 'bg-[#1a1a2e]/40 border-[#32C9B5]/30 shadow-[#32C9B5]/10' 
          : 'bg-white/95 border-[#32C9B5]/20 shadow-[#32C9B5]/15'
      }`}>
        <div className={`p-8 border-b transition-all duration-500 ${
          dark ? 'border-[#32C9B5]/30' : 'border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`text-3xl font-bold bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent`}>
                Analytics Review
              </h3>
              <p className={`text-lg mt-2 ${dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'}`}>
                Comprehensive performance insights and trends
              </p>
            </div>
            <button
              className={`px-6 py-3 rounded-2xl font-semibold text-sm transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
                dark 
                  ? 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] text-white hover:from-[#5ee7d4] hover:to-[#32C9B5] shadow-2xl shadow-[#32C9B5]/30' 
                  : 'bg-gradient-to-r from-[#32C9B5] to-[#26a896] text-white hover:from-[#26a896] hover:to-[#1f8a7a] shadow-2xl shadow-[#32C9B5]/30'
              }`}
              onClick={handleDownloadReport}
              title="Download Professional Analytics Report"
            >
              <span className="flex items-center space-x-2">
                <FiDownload className="h-5 w-5" />
                <span>Download Professional Report</span>
              </span>
            </button>
          </div>
        </div>
        
        <div className="p-8">
          {/* Chart Type Selector */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              { type: 'bar', icon: FiBarChart2, label: 'Bar Chart' },
              { type: 'pie', icon: FiPieChart, label: 'Pie Chart' },
              { type: 'line', icon: FiTrendingUp, label: 'Line Chart' },
              { type: 'doughnut', icon: FiPieChart, label: 'Doughnut Chart' }
            ].map(({ type, icon: Icon, label }) => (
              <button
                key={type}
                onClick={() => setChartType(type)}
                className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
                  chartType === type
                    ? dark 
                      ? 'bg-[#32C9B5] text-white shadow-lg shadow-[#32C9B5]/30' 
                      : 'bg-[#32C9B5] text-white shadow-lg shadow-[#32C9B5]/30'
                    : dark
                      ? 'bg-[#1a1a2e]/60 text-[#32C9B5] border border-[#32C9B5]/30 hover:bg-[#5BAEA6]/30'
                      : 'bg-gray-100 text-[#111113] border border-gray-300 hover:bg-gray-200'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className={`p-6 rounded-2xl transition-all duration-500 ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
            }`}>
              <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Total Reports</p>
              <p className={`text-4xl font-black mt-2 bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent`}>
                {totalSum}
              </p>
            </div>
            <div className={`p-6 rounded-2xl transition-all duration-500 ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
            }`}>
              <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Active Centers</p>
              <p className={`text-4xl font-black mt-2 bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent`}>
                {dataRows.filter(r => totals[dataRows.indexOf(r)] > 0).length}
              </p>
            </div>
            <div className={`p-6 rounded-2xl transition-all duration-500 ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
            }`}>
              <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Avg per Center</p>
              <p className={`text-4xl font-black mt-2 bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent`}>
                {dataRows.length > 0 ? (totalSum / dataRows.length).toFixed(1) : 0}
              </p>
            </div>
            <div className={`p-6 rounded-2xl transition-all duration-500 ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
            }`}>
              <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Top Bad Performer</p>
              <p className={`text-2xl font-black mt-2 bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent`}>
                {(() => {
                  if (sortedDataRows.length === 0) return 'N/A'
                  
                  // Since sortedDataRows is already sorted by total (highest first),
                  // the first item is the center with the highest total
                  return sortedDataRows[0].center
                })()}
              </p>
              <p className={`text-sm mt-1 ${dark ? 'text-[#32C9B5]/70' : 'text-[#111113]/60'}`}>
                {sortedDataRows.length > 0 ? `${totals[0]} reports` : '0 reports'}
              </p>
            </div>
          </div>

          {/* Chart */}
          <div ref={chartRef} className="bg-white dark:bg-[#1a1a2e]/40 rounded-2xl p-6" style={{ height: '500px' }}>
            {getChart()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsReview
