import React, { useState, useEffect } from 'react'
import { FiTrendingUp, FiActivity, FiBarChart2, FiUsers, FiTarget, FiAward, FiAlertCircle, FiCheckCircle, FiDownload } from 'react-icons/fi'
import marsLogo from './assets/mars logo.png'

const Performance = ({ dataRows, dark }) => {
  const [selectedMetric, setSelectedMetric] = useState('overall')
  const [timeRange, setTimeRange] = useState('week')

  // Calculate performance metrics
  const totals = dataRows.map(r => (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa))
  const totalSum = totals.reduce((a,b)=>a+b,0)
  
  const performanceData = dataRows.map(r => {
    const total = r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa
    const performanceScore = total > 0 ? Math.min(100, (total / 10) * 100) : 0
    return {
      center: r.center,
      total,
      performanceScore,
      medicare: r.medicare,
      notMedicare: r.notMedicare,
      frustrated: r.frustrated,
      retirement: r.retirement,
      urdu: r.urdu,
      poa: r.poa
    }
  }).sort((a, b) => b.total - a.total)

  const metrics = [
    { id: 'overall', label: 'Overall Performance', icon: FiBarChart2 },
    { id: 'medicare', label: 'Medicare Processing', icon: FiTarget },
    { id: 'frustrated', label: 'Customer Satisfaction', icon: FiUsers },
    { id: 'efficiency', label: 'Efficiency Score', icon: FiActivity }
  ]

  const getPerformanceColor = (total) => {
    if (total === 0) return dark ? '#10b981' : '#059669'  // Zero bad calls = Good (Green)
    if (total >= 8) return dark ? '#ef4444' : '#dc2626'  // High bad calls = Bad (Red)
    return dark ? '#f59e0b' : '#d97706'  // Any bad calls > 0 = Average (Yellow)
  }

  const getPerformanceStatus = (total) => {
    if (total === 0) return 'Good'  // Zero bad calls = Good status
    if (total >= 8) return 'Bad'  // High bad calls = Bad status
    return 'Average'  // Any bad calls > 0 but < 8 = Average status
  }

  const getStatusIcon = (total) => {
    if (total === 0) return FiCheckCircle  // Zero bad calls = Check (Good)
    if (total >= 8) return FiAlertCircle  // High bad calls = Alert (Bad)
    return FiAward  // Any bad calls > 0 but < 8 = Award (Average)
  }

  const handleDownloadReport = () => {
    // Create a canvas element
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    // Set canvas size for professional layout
    canvas.width = 1600
    canvas.height = Math.max(900, performanceData.length * 120 + 400)
    
    // Load Mars logo
    const logoImg = new Image()
    logoImg.crossOrigin = 'anonymous'
    logoImg.onload = () => {
      drawReport()
    }
    logoImg.onerror = () => {
      // If logo fails to load, draw without it
      drawReport()
    }
    logoImg.src = marsLogo
    
    const drawReport = () => {
    
    // Professional gradient background with texture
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
    
    // Add professional border with shadow effect
    ctx.strokeStyle = '#32C9B5'
    ctx.lineWidth = 4
    ctx.strokeRect(0, 0, canvas.width, canvas.height)
    
    // Inner border for depth
    ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.3)' : 'rgba(50, 201, 181, 0.2)'
    ctx.lineWidth = 1
    ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16)
    
    // Professional header background with requested gradient
    const headerGradient = ctx.createLinearGradient(0, 0, canvas.width, 160)
    headerGradient.addColorStop(0, '#30C2AE')
    headerGradient.addColorStop(0.3, '#2ba393')
    headerGradient.addColorStop(0.7, '#26a085')
    headerGradient.addColorStop(1, '#1e7a6b')
    ctx.fillStyle = headerGradient
    ctx.fillRect(0, 0, canvas.width, 160)
    
    // Header shadow effect
    const shadowGradient = ctx.createLinearGradient(0, 160, 0, 170)
    shadowGradient.addColorStop(0, 'rgba(0, 0, 0, 0.2)')
    shadowGradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = shadowGradient
    ctx.fillRect(0, 160, canvas.width, 10)
    
    // Company logo area with enhanced styling
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'
    ctx.fillRect(40, 20, 100, 100)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
    ctx.lineWidth = 2
    ctx.strokeRect(40, 20, 100, 100)
    
    // Draw Mars logo with black color filter
    if (logoImg.complete && logoImg.naturalWidth > 0) {
      // Create a temporary canvas to apply black filter to the logo
      const tempCanvas = document.createElement('canvas')
      const tempCtx = tempCanvas.getContext('2d')
      tempCanvas.width = 90
      tempCanvas.height = 90
      
      // Draw the original logo
      tempCtx.drawImage(logoImg, 0, 0, 90, 90)
      
      // Apply black filter by getting image data and making it black
      const imageData = tempCtx.getImageData(0, 0, 90, 90)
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
      ctx.drawImage(tempCanvas, 45, 25)
    } else {
      // Fallback Mars logo design - BLACK as requested
      ctx.fillStyle = '#000000'  // Changed to black
      ctx.font = 'bold 36px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('🚀', 90, 60)
      ctx.font = 'bold 20px Arial'
      ctx.fillText('MARS', 90, 85)
      ctx.font = 'bold 14px Arial'
      ctx.fillText('BPO', 90, 105)
    }
    
    // Add decorative elements
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)'
    for (let i = 0; i < 6; i++) {
      ctx.beginPath()
      ctx.arc(canvas.width - 120 + i * 18, 35 + i * 12, 4, 0, 2 * Math.PI)
      ctx.fill()
    }
    
    // Main title - BLACK as requested
    ctx.textAlign = 'left'
    ctx.fillStyle = '#000000'  // Changed to black
    ctx.font = 'bold 42px Arial'
    ctx.fillText('PERFORMANCE ANALYTICS REPORT', 180, 45)
    
    // Subtitle and date - BLACK as requested
    ctx.font = '20px Arial'
    ctx.fillStyle = '#000000'  // Changed to black
    ctx.fillText('Comprehensive Center Performance Analysis & Metrics', 180, 85)
    
    // Date and stats in top right - BLACK as requested
    ctx.textAlign = 'right'
    ctx.fillStyle = '#000000'  // Changed to black
    ctx.font = 'bold 18px Arial'
    ctx.fillText(`Generated: ${new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })}`, canvas.width - 60, 50)
    ctx.font = '16px Arial'
    ctx.fillText(`Total Centers: ${performanceData.length}`, canvas.width - 60, 75)
    ctx.fillText(`Total Bad Reports: ${totalSum}`, canvas.width - 60, 95)
    ctx.fillText(`Avg Performance: ${performanceData.length > 0 ? (performanceData.reduce((sum, p) => sum + p.performanceScore, 0) / performanceData.length).toFixed(1) : 0}%`, canvas.width - 60, 115)
    
    // Performance summary cards section
    const cardY = 200
    const cardWidth = 280
    const cardHeight = 120
    const cardSpacing = 40
    const totalCardsWidth = 4 * cardWidth + 3 * cardSpacing
    const startX = (canvas.width - totalCardsWidth) / 2
    
    // Summary cards data
    const summaryCards = [
      { 
        title: 'Total Bad Reports', 
        value: totalSum, 
        color: '#32C9B5',
        icon: '📊'
      },
      { 
        title: 'Avg Performance', 
        value: `${performanceData.length > 0 ? (performanceData.reduce((sum, p) => sum + p.performanceScore, 0) / performanceData.length).toFixed(1) : 0}%`, 
        color: '#10b981',
        icon: '📈'
      },
      { 
        title: 'Top Bad Performer', 
        value: performanceData[0]?.center || 'N/A', 
        color: '#f59e0b',
        icon: '🏆'
      },
      { 
        title: 'Active Centers', 
        value: performanceData.filter(p => p.total > 0).length, 
        color: '#8b5cf6',
        icon: '🎯'
      }
    ]
    
    // Draw summary cards
    summaryCards.forEach((card, index) => {
      const cardX = startX + index * (cardWidth + cardSpacing)
      
      // Card background with gradient
      const cardGradient = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardHeight)
      if (dark) {
        cardGradient.addColorStop(0, 'rgba(30, 41, 59, 0.9)')
        cardGradient.addColorStop(1, 'rgba(17, 17, 19, 0.9)')
      } else {
        cardGradient.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
        cardGradient.addColorStop(1, 'rgba(248, 250, 252, 0.95)')
      }
      ctx.fillStyle = cardGradient
      ctx.fillRect(cardX, cardY, cardWidth, cardHeight)
      
      // Card border
      ctx.strokeStyle = card.color
      ctx.lineWidth = 3
      ctx.strokeRect(cardX, cardY, cardWidth, cardHeight)
      
      // Card icon
      ctx.font = '32px Arial'
      ctx.fillStyle = card.color
      ctx.textAlign = 'left'
      ctx.fillText(card.icon, cardX + 20, cardY + 45)
      
      // Card title
      ctx.font = 'bold 16px Arial'
      ctx.fillStyle = dark ? '#32C9B5' : '#1e293b'
      ctx.fillText(card.title, cardX + 70, cardY + 30)
      
      // Card value
      ctx.font = 'bold 28px Arial'
      ctx.fillStyle = card.color
      ctx.fillText(String(card.value), cardX + 70, cardY + 65)
    })
    
    // Table headers with professional styling
    const headers = ['Center', 'Total Bad Reports', 'Bad Calls Score', 'Status']
    const columnWidths = [300, 250, 300, 250]
    let xPos = 100
    const headerY = 380
    
    // Header background
    const headerBg = ctx.createLinearGradient(0, headerY, 0, headerY + 60)
    headerBg.addColorStop(0, dark ? '#1e293b' : '#f1f5f9')
    headerBg.addColorStop(1, dark ? '#334155' : '#e2e8f0')
    ctx.fillStyle = headerBg
    ctx.fillRect(100, headerY, canvas.width - 200, 60)
    
    // Header border
    ctx.strokeStyle = '#32C9B5'
    ctx.lineWidth = 3
    ctx.strokeRect(100, headerY, canvas.width - 200, 60)
    
    ctx.font = 'bold 18px Arial'
    ctx.fillStyle = dark ? '#32C9B5' : '#1e293b'
    ctx.textAlign = 'center'
    
    headers.forEach((header, index) => {
      ctx.fillText(header, xPos + columnWidths[index] / 2, headerY + 25)
      
      // Vertical separators
      if (index < headers.length - 1) {
        ctx.strokeStyle = '#32C9B5'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(xPos + columnWidths[index], headerY)
        ctx.lineTo(xPos + columnWidths[index], headerY + 60)
        ctx.stroke()
      }
      
      xPos += columnWidths[index]
    })
    
    // Data rows with enhanced styling
    let yPos = 450
    ctx.font = '16px Arial'
    ctx.textAlign = 'left'
    
    performanceData.forEach((center, index) => {
      xPos = 100
      const rowHeight = 100
      
      // Alternating row backgrounds with subtle gradients
      if (index % 2 === 0) {
        const rowGradient = ctx.createLinearGradient(0, yPos, 0, yPos + rowHeight)
        if (dark) {
          rowGradient.addColorStop(0, 'rgba(30, 41, 59, 0.3)')
          rowGradient.addColorStop(1, 'rgba(51, 65, 85, 0.3)')
        } else {
          rowGradient.addColorStop(0, 'rgba(248, 250, 252, 0.8)')
          rowGradient.addColorStop(1, 'rgba(241, 245, 249, 0.8)')
        }
        ctx.fillStyle = rowGradient
        ctx.fillRect(100, yPos, canvas.width - 200, rowHeight)
      }
      
      // Row border
      ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.2)' : 'rgba(50, 201, 181, 0.3)'
      ctx.lineWidth = 1
      ctx.strokeRect(100, yPos, canvas.width - 200, rowHeight)
      
      ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
      
      // Center Name with professional Mars logo in teal circle
      const logoCircleSize = 28
      const logoCircleX = xPos + 15
      const logoCircleY = yPos + 20
      
      // Teal background circle for logo
      ctx.fillStyle = '#32C9B5'  // Teal background as requested
      ctx.beginPath()
      ctx.arc(logoCircleX + logoCircleSize/2, logoCircleY + logoCircleSize/2, logoCircleSize/2, 0, 2 * Math.PI)
      ctx.fill()
      
      // Logo border for definition
      ctx.strokeStyle = '#000000'
      ctx.lineWidth = 1
      ctx.stroke()
      
      // Draw Mars logo in black (using the already loaded logo)
      if (logoImg.complete && logoImg.naturalWidth > 0) {
        // Create a temporary canvas to apply black filter to the logo
        const tempCanvas = document.createElement('canvas')
        const tempCtx = tempCanvas.getContext('2d')
        const logoSize = logoCircleSize - 4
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
        ctx.drawImage(tempCanvas, logoCircleX + 2, logoCircleY + 2)
      } else {
        // Fallback Mars logo - black rocket emoji
        ctx.fillStyle = '#000000'
        ctx.font = 'bold 14px Arial'
        ctx.textAlign = 'center'
        ctx.fillText('🚀', logoCircleX + logoCircleSize/2, logoCircleY + logoCircleSize/2 + 4)
      }
      
      // Center name positioned after logo
      ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
      ctx.font = 'bold 18px Arial'
      ctx.textAlign = 'left'
      ctx.fillText(center.center, logoCircleX + logoCircleSize + 10, yPos + 35)
      
      // Additional center info below name
      ctx.font = '14px Arial'
      ctx.fillStyle = dark ? '#cbd5e1' : '#64748b'
      ctx.fillText('Performance Center', logoCircleX + logoCircleSize + 10, yPos + 55)
      xPos += columnWidths[0]
      
      // Total Reports with color coding based on status logic
      let reportColor = '#10b981' // Default green
      if (center.total === 0) {
        reportColor = '#10b981' // Green for zero (Good)
      } else if (center.total >= 8) {
        reportColor = '#ef4444' // Red for high bad calls (Bad)
      } else {
        reportColor = '#f59e0b' // Yellow for some bad calls (Average)
      }
      
      // Report badge background (light pill for contrast; colored border)
      const badgeWidth = 140
      const badgeHeight = 52
      const badgeRadius = 18
      const badgeX = xPos + (columnWidths[1] - badgeWidth) / 2
      const badgeY = yPos + 24
      ctx.save()
      ctx.shadowColor = reportColor + '33'
      ctx.shadowBlur = 10
      const badgeGradient = ctx.createLinearGradient(badgeX, badgeY, badgeX, badgeY + badgeHeight)
      badgeGradient.addColorStop(0, dark ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,1)')
      badgeGradient.addColorStop(1, dark ? 'rgba(241,245,249,0.95)' : 'rgba(241,245,249,1)')
      ctx.fillStyle = badgeGradient
      ctx.beginPath()
      ctx.moveTo(badgeX + badgeRadius, badgeY)
      ctx.lineTo(badgeX + badgeWidth - badgeRadius, badgeY)
      ctx.quadraticCurveTo(badgeX + badgeWidth, badgeY, badgeX + badgeWidth, badgeY + badgeRadius)
      ctx.lineTo(badgeX + badgeWidth, badgeY + badgeHeight - badgeRadius)
      ctx.quadraticCurveTo(badgeX + badgeWidth, badgeY + badgeHeight, badgeX + badgeWidth - badgeRadius, badgeY + badgeHeight)
      ctx.lineTo(badgeX + badgeRadius, badgeY + badgeHeight)
      ctx.quadraticCurveTo(badgeX, badgeY + badgeHeight, badgeX, badgeY + badgeHeight - badgeRadius)
      ctx.lineTo(badgeX, badgeY + badgeRadius)
      ctx.quadraticCurveTo(badgeX, badgeY, badgeX + badgeRadius, badgeY)
      ctx.closePath()
      ctx.fill()
      // colored border
      ctx.strokeStyle = reportColor
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.restore()
      
      // Report number - bold black for maximum legibility
      ctx.fillStyle = '#000000'
      ctx.font = 'bold 26px Arial'
      ctx.textAlign = 'center'
      ctx.fillText(center.total, badgeX + badgeWidth / 2, badgeY + badgeHeight / 2 + 9)
      
      xPos += columnWidths[1]
      
      // Performance Score with bar
      const perfColumnCenter = xPos + columnWidths[2] / 2
      const perfY = yPos + 30
      
      // Performance percentage
      ctx.font = 'bold 22px Arial'
      ctx.fillStyle = center.total === 0 ? '#10b981' : 
                     center.total >= 8 ? '#ef4444' : '#f59e0b'
      ctx.textAlign = 'center'
      ctx.fillText(`${center.performanceScore.toFixed(1)}%`, perfColumnCenter, perfY)
      
      // Performance bar background
      const barWidth = 180
      const barHeight = 16
      const barX = perfColumnCenter - barWidth / 2
      ctx.fillStyle = dark ? '#374151' : '#e5e7eb'
      ctx.fillRect(barX, perfY + 15, barWidth, barHeight)
      
      // Performance bar fill with gradient based on total bad calls
      const fillWidth = (center.performanceScore / 100) * barWidth
      const perfGradient = ctx.createLinearGradient(barX, perfY + 15, barX + fillWidth, perfY + 15)
      
      if (center.total === 0) {
        perfGradient.addColorStop(0, '#10b981')  // Good - Green
        perfGradient.addColorStop(1, '#059669')
      } else if (center.total >= 8) {
        perfGradient.addColorStop(0, '#ef4444')  // Bad - Red
        perfGradient.addColorStop(1, '#dc2626')
      } else {
        perfGradient.addColorStop(0, '#f59e0b')  // Average - Yellow
        perfGradient.addColorStop(1, '#d97706')
      }
      
      ctx.fillStyle = perfGradient
      ctx.fillRect(barX, perfY + 15, fillWidth, barHeight)
      
      // Performance bar border
      ctx.strokeStyle = dark ? '#64748b' : '#9ca3af'
      ctx.lineWidth = 1
      ctx.strokeRect(barX, perfY + 15, barWidth, barHeight)
      
      xPos += columnWidths[2]
      
      // Status with icon and text based on actual total bad calls
      const status = center.total === 0 ? 'Good' :
                     center.total >= 8 ? 'Bad' : 'Average'
      const isGood = center.total === 0
      const isBad = center.total >= 8
      const baseColor = isGood ? '#10b981' : isBad ? '#ef4444' : '#f59e0b'
      const pillWidth = 180
      const pillHeight = 50
      const pillRadius = 20
      const pillX = xPos + (columnWidths[3] - pillWidth) / 2
      const pillY = yPos + (rowHeight - pillHeight) / 2
      const pillBgColor = dark
        ? (isGood ? 'rgba(16, 185, 129, 0.22)' : isBad ? 'rgba(239, 68, 68, 0.22)' : 'rgba(245, 158, 11, 0.22)')
        : (isGood ? 'rgba(16, 185, 129, 0.10)' : isBad ? 'rgba(239, 68, 68, 0.10)' : 'rgba(245, 158, 11, 0.10)')
      const pillBorderColor = dark
        ? (isGood ? 'rgba(16, 185, 129, 0.7)' : isBad ? 'rgba(239, 68, 68, 0.7)' : 'rgba(245, 158, 11, 0.7)')
        : (isGood ? 'rgba(16, 185, 129, 0.9)' : isBad ? 'rgba(239, 68, 68, 0.9)' : 'rgba(245, 158, 11, 0.9)')
      
      ctx.save()
      ctx.shadowColor = baseColor + '44'
      ctx.shadowBlur = 10
      ctx.fillStyle = pillBgColor
      ctx.strokeStyle = pillBorderColor
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(pillX + pillRadius, pillY)
      ctx.lineTo(pillX + pillWidth - pillRadius, pillY)
      ctx.quadraticCurveTo(pillX + pillWidth, pillY, pillX + pillWidth, pillY + pillRadius)
      ctx.lineTo(pillX + pillWidth, pillY + pillHeight - pillRadius)
      ctx.quadraticCurveTo(pillX + pillWidth, pillY + pillHeight, pillX + pillWidth - pillRadius, pillY + pillHeight)
      ctx.lineTo(pillX + pillRadius, pillY + pillHeight)
      ctx.quadraticCurveTo(pillX, pillY + pillHeight, pillX, pillY + pillHeight - pillRadius)
      ctx.lineTo(pillX, pillY + pillRadius)
      ctx.quadraticCurveTo(pillX, pillY, pillX + pillRadius, pillY)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
      ctx.restore()
      
      const iconCenterX = pillX + 24
      const iconCenterY = pillY + pillHeight / 2
      ctx.fillStyle = baseColor
      ctx.beginPath()
      ctx.arc(iconCenterX, iconCenterY, 12, 0, 2 * Math.PI)
      ctx.fill()
      
      ctx.strokeStyle = dark ? '#020617' : '#ffffff'
      ctx.lineWidth = 3
      ctx.lineCap = 'round'
      ctx.beginPath()
      if (isGood) {
        ctx.moveTo(iconCenterX - 5, iconCenterY)
        ctx.lineTo(iconCenterX - 1, iconCenterY + 5)
        ctx.lineTo(iconCenterX + 6, iconCenterY - 6)
      } else if (isBad) {
        ctx.moveTo(iconCenterX - 5, iconCenterY - 5)
        ctx.lineTo(iconCenterX + 5, iconCenterY + 5)
        ctx.moveTo(iconCenterX + 5, iconCenterY - 5)
        ctx.lineTo(iconCenterX - 5, iconCenterY + 5)
      } else {
        ctx.moveTo(iconCenterX, iconCenterY - 6)
        ctx.lineTo(iconCenterX, iconCenterY + 2)
        ctx.moveTo(iconCenterX, iconCenterY + 6)
        ctx.lineTo(iconCenterX, iconCenterY + 7)
      }
      ctx.stroke()
      
      ctx.font = 'bold 15px Arial'
      ctx.textAlign = 'left'
      ctx.fillStyle = baseColor
      ctx.fillText(status.toUpperCase(), pillX + 44, pillY + pillHeight / 2 + 5)
      
      yPos += rowHeight + 10
    })
    
    // Footer with branding
    const footerY = yPos + 40
    ctx.fillStyle = dark ? 'rgba(50, 201, 181, 0.1)' : 'rgba(50, 201, 181, 0.05)'
    ctx.fillRect(0, footerY, canvas.width, 80)
    
    ctx.font = '16px Arial'
    ctx.fillStyle = dark ? '#64748b' : '#475569'
    ctx.textAlign = 'center'
    ctx.fillText('Mars BPO - Performance Analytics Dashboard', canvas.width / 2, footerY + 30)
    ctx.font = '14px Arial'
    ctx.fillText('This report contains confidential performance data and analytics', canvas.width / 2, footerY + 55)
    
    // Convert canvas to blob and download
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `mars-performance-analytics-report-${new Date().toISOString().split('T')[0]}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }, 'image/png', 1.0)
    
    } // Close drawReport function
    
    // Try to load logo, but also call drawReport directly as fallback
    setTimeout(() => drawReport(), 100)
  }

  return (
    <div className="min-h-screen transition-all duration-500">
      <div className={`rounded-3xl backdrop-blur-xl border transition-all duration-500 shadow-2xl ${
        dark 
          ? 'bg-[#1a1a2e]/40 border-[#32C9B5]/30 shadow-[#32C9B5]/10' 
          : 'bg-white/95 border-[#32C9B5]/20 shadow-[#32C9B5]/15'
      }`}>
        {/* Header */}
        <div className={`p-8 border-b transition-all duration-500 ${
          dark ? 'border-[#32C9B5]/30' : 'border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`text-3xl font-bold bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent`}>
                Performance Metrics
              </h3>
              <p className={`text-lg mt-2 ${dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'}`}>
                Real-time performance analysis and insights
              </p>
            </div>
            <div className="flex items-center space-x-3">
              {/* Time Range Selector */}
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  dark 
                    ? 'bg-[#1a1a2e]/60 text-[#32C9B5] border border-[#32C9B5]/30' 
                    : 'bg-gray-100 text-[#111113] border border-gray-300'
                }`}
              >
                <option value="day">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
              </select>
              
              {/* Download Report Button */}
              <button
                onClick={handleDownloadReport}
                className={`flex items-center px-6 py-4 rounded-2xl border-2 font-semibold transition-all duration-300 shadow-lg hover:scale-105 ${
                  dark
                    ? 'bg-gradient-to-r from-purple-600 to-purple-700 border-purple-600 text-white hover:from-purple-500 hover:to-purple-600 shadow-purple-600/20'
                    : 'bg-gradient-to-r from-purple-600 to-purple-700 border-purple-600 text-white hover:from-purple-500 hover:to-purple-600 shadow-purple-600/20'
                }`}
                title="Download Performance Report"
              >
                <FiDownload className="w-5 h-5 mr-2" />
                Download Report
              </button>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Metrics Selector */}
          <div className="flex flex-wrap gap-3 mb-8">
            {metrics.map((metric) => {
              const Icon = metric.icon
              return (
                <button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 ${
                    selectedMetric === metric.id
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
                    <span>{metric.label}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Performance Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/80 to-[#111113]/80 border-2 border-[#32C9B5]/40 shadow-xl shadow-[#32C9B5]/20' : 'bg-gradient-to-br from-[#32C9B5]/15 to-white border-2 border-[#32C9B5]/30 shadow-xl shadow-[#32C9B5]/15'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Total Bad Calls</p>
                  <p className={`text-5xl font-black mt-2 bg-gradient-to-r ${
                    dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
                  } bg-clip-text text-transparent drop-shadow-2xl`}>
                    {totalSum}
                  </p>
                </div>
                <FiActivity className={`h-8 w-8 ${dark ? 'text-[#32C9B5]/60' : 'text-[#32C9B5]/40'}`} />
              </div>
            </div>
            
            <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/80 to-[#111113]/80 border-2 border-[#32C9B5]/40 shadow-xl shadow-[#32C9B5]/20' : 'bg-gradient-to-br from-[#32C9B5]/15 to-white border-2 border-[#32C9B5]/30 shadow-xl shadow-[#32C9B5]/15'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Avg Score</p>
                  <p className={`text-4xl font-black mt-2 bg-gradient-to-r ${
                    dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
                  } bg-clip-text text-transparent drop-shadow-lg`}>
                    {dataRows.length > 0 ? (performanceData.reduce((sum, p) => sum + p.performanceScore, 0) / dataRows.length).toFixed(1) : 0}%
                  </p>
                </div>
                <FiTrendingUp className={`h-8 w-8 ${dark ? 'text-[#32C9B5]/60' : 'text-[#32C9B5]/40'}`} />
              </div>
            </div>

            <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/80 to-[#111113]/80 border-2 border-[#32C9B5]/40 shadow-xl shadow-[#32C9B5]/20' : 'bg-gradient-to-br from-[#32C9B5]/15 to-white border-2 border-[#32C9B5]/30 shadow-xl shadow-[#32C9B5]/15'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Top Bad Performer</p>
                  <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
                    dark ? 'from-[#10b981] to-[#34d399]' : 'from-[#059669] to-[#10b981]'
                  } bg-clip-text text-transparent drop-shadow-lg`}>
                    {performanceData[0]?.center || 'N/A'}
                  </p>
                </div>
                <FiAward className={`h-8 w-8 ${dark ? 'text-[#10b981]/60' : 'text-[#059669]/40'}`} />
              </div>
            </div>

            <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
              dark ? 'bg-gradient-to-br from-[#1a1a2e]/80 to-[#111113]/80 border-2 border-[#32C9B5]/40 shadow-xl shadow-[#32C9B5]/20' : 'bg-gradient-to-br from-[#32C9B5]/15 to-white border-2 border-[#32C9B5]/30 shadow-xl shadow-[#32C9B5]/15'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Active Centers</p>
                  <p className={`text-4xl font-black mt-2 bg-gradient-to-r ${
                    dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
                  } bg-clip-text text-transparent drop-shadow-lg`}>
                    {dataRows.filter(r => totals[dataRows.indexOf(r)] > 0).length}
                  </p>
                </div>
                <FiTarget className={`h-8 w-8 ${dark ? 'text-[#32C9B5]/60' : 'text-[#32C9B5]/40'}`} />
              </div>
            </div>
          </div>

          {/* Performance Table */}
          <div className={`rounded-2xl overflow-hidden transition-all duration-500 ${
            dark ? 'bg-[#1a1a2e]/40 border border-[#32C9B5]/30' : 'bg-white/80 border border-[#32C9B5]/20'
          }`}>
            <div className={`p-6 border-b ${dark ? 'border-[#32C9B5]/30' : 'border-[#32C9B5]/20'}`}>
              <h4 className={`text-xl font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>
                Center Performance Breakdown
              </h4>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`${
                  dark ? 'bg-gradient-to-r from-[#1a1a2e]/80 to-[#111113]/60' : 'bg-gradient-to-r from-[#32C9B5]/5 to-[#32C9B5]/10'
                }`}>
                  <tr className={`text-sm font-bold uppercase tracking-wider ${
                    dark ? 'text-[#32C9B5]' : 'text-[#111113]'
                  }`}>
                    <th className="p-6 text-left">
                      <div className="flex items-center space-x-2">
                        <div className="w-1 h-8 bg-gradient-to-b from-[#32C9B5] to-[#2ba393] rounded-full"></div>
                        <span>Center</span>
                      </div>
                    </th>
                    <th className="p-6 text-left">Total Bad Calls</th>
                    <th className="p-6 text-center">Bad Call Score</th>
                    <th className="p-6 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {performanceData.map((center, index) => {
                    const StatusIcon = getStatusIcon(center.total)
                    const statusColor = getPerformanceColor(center.total)
                    
                    return (
                      <tr key={center.center} className={`border-t transition-all duration-300 hover:${
                        dark ? 'bg-[#5BAEA6]/8' : 'bg-[#5BAEA6]/5'
                      } ${
                        dark ? 'border-[#32C9B5]/20' : 'border-[#32C9B5]/20'
                      }`}>
                        <td className="p-6">
                          <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${
                              dark ? 'bg-gradient-to-br from-[#32C9B5] to-[#2ba393]' : 'bg-gradient-to-br from-[#32C9B5] to-[#26a896]'
                            }`}>
                              <img 
                                src={marsLogo} 
                                alt="Mars Logo" 
                                className="w-8 h-8 object-contain"
                                style={{ filter: 'brightness(0) saturate(100%)' }}
                              />
                            </div>
                            <div className="flex flex-col">
                              <span className={`text-xl font-bold ${dark ? 'text-white' : 'text-[#111113]'}`}>
                                {center.center}
                              </span>
                              <span className={`text-sm font-medium ${dark ? 'text-[#32C9B5]/70' : 'text-[#111113]/60'}`}>
                                Performance Center
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="p-6">
                          <div className={`inline-flex items-center px-4 py-2 rounded-2xl text-lg font-bold border-2 shadow-md ${
                            (() => {
                              const maxTotal = Math.max(...performanceData.map(c => c.total))
                              const percentage = maxTotal > 0 ? (center.total / maxTotal) * 100 : 0
                              
                              if (center.total === 0) {
                                return dark ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-green-100 text-green-700 border-green-200'
                              } else if (percentage >= 80) {
                                return dark ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-red-100 text-red-700 border-red-200'
                              } else if (percentage >= 60) {
                                return dark ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' : 'bg-orange-100 text-orange-700 border-orange-200'
                              } else if (percentage >= 40) {
                                return dark ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                              } else if (percentage >= 20) {
                                return dark ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' : 'bg-blue-100 text-blue-700 border-blue-200'
                              } else {
                                return dark ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-green-100 text-green-700 border-green-200'
                              }
                            })()
                          }`}>
                            <FiActivity className="w-4 h-4 mr-2" />
                            <span className="font-bold text-lg">{center.total}</span>
                          </div>
                        </td>
                        <td className="p-6">
                          <div className="flex items-center justify-center">
                            <div className="flex items-center space-x-3">
                              <div className="relative">
                                <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                  <div 
                                    className="h-4 rounded-full transition-all duration-700"
                                    style={{ 
                                      width: `${center.performanceScore}%`,
                                      backgroundColor: statusColor
                                    }}
                                  />
                                </div>
                              </div>
                              <span className={`text-xl font-black`} style={{ color: statusColor }}>
                                {center.performanceScore.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="p-6">
                          <div className="flex items-center justify-center">
                            <div className={`flex items-center space-x-2 px-4 py-2 rounded-2xl border-2 ${
                              center.total === 0 ? (dark ? 'bg-green-500/20 border-green-500/30' : 'bg-green-100 border-green-200') :
                              center.total >= 8 ? (dark ? 'bg-red-500/20 border-red-500/30' : 'bg-red-100 border-red-200') :
                              (dark ? 'bg-yellow-500/20 border-yellow-500/30' : 'bg-yellow-100 border-yellow-200')
                            }`}>
                              <StatusIcon className="h-5 w-5" style={{ color: statusColor }} />
                              <span className={`font-bold text-sm`} style={{ color: statusColor }}>
                                {getPerformanceStatus(center.total)}
                              </span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Performance
