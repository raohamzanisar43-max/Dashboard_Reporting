import React, { useState, useMemo } from 'react'
import { FiTrendingUp, FiBarChart2, FiActivity, FiTarget, FiFilter, FiEdit2, FiSave, FiX, FiPlus, FiDownload, FiRefreshCcw, FiDatabase, FiClock, FiAlertTriangle } from 'react-icons/fi'
import marsLogo from './assets/mars logo.png'

// Editable Violation Reasons Component
const EditableViolationReasons = ({ centreName, dark, initialValues }) => {
  const [violations, setViolations] = useState(initialValues)
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  const handleEdit = (id, currentValue) => {
    setEditingId(id)
    setEditValue(currentValue)
  }

  const handleSave = (id) => {
    setViolations(prev => prev.map(v => 
      v.id === id ? { ...v, reason: editValue } : v
    ))
    setEditingId(null)
    setEditValue('')
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditValue('')
  }

  const handleAddViolation = () => {
    const newId = Math.max(...violations.map(v => v.id), 0) + 1
    setViolations(prev => [...prev, { id: newId, reason: 'New violation reason', count: 0 }])
  }

  const handleDeleteViolation = (id) => {
    setViolations(prev => prev.filter(v => v.id !== id))
  }

  return (
    <div className="space-y-3">
      {violations.map((violation) => (
        <div key={violation.id} className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 ${
          dark ? 'bg-[#1a1a2e]/40 border border-[#32C9B5]/20' : 'bg-gray-50/80 border border-gray-200'
        }`}>
          <div className="flex items-center space-x-3 flex-1">
            <div className={`w-2 h-2 rounded-full ${
              violation.count >= 5 ? 'bg-red-500' :
              violation.count >= 3 ? 'bg-yellow-500' :
              violation.count > 0 ? 'bg-blue-500' : 'bg-green-500'
            }`} />
            
            {editingId === violation.id ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  dark 
                    ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                    : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                }`}
                autoFocus
              />
            ) : (
              <span className={`flex-1 text-sm font-medium ${dark ? 'text-[#cbd5e1]' : 'text-[#475569]'}`}>
                {violation.reason}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
              violation.count >= 5
                ? dark ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-700'
                : violation.count >= 3
                ? dark ? 'bg-yellow-500/20 text-yellow-400' : 'bg-yellow-100 text-yellow-700'
                : violation.count > 0
                ? dark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700'
                : dark ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700'
            }`}>
              {violation.count}
            </span>

            {editingId === violation.id ? (
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => handleSave(violation.id)}
                  className={`p-1 rounded-lg transition-all duration-300 ${
                    dark ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' : 'bg-green-100 text-green-600 hover:bg-green-200'
                  }`}
                >
                  <FiSave className="h-3 w-3" />
                </button>
                <button
                  onClick={handleCancel}
                  className={`p-1 rounded-lg transition-all duration-300 ${
                    dark ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-red-100 text-red-600 hover:bg-red-200'
                  }`}
                >
                  <FiX className="h-3 w-3" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => handleEdit(violation.id, violation.reason)}
                  className={`p-1 rounded-lg transition-all duration-300 ${
                    dark ? 'bg-[#32C9B5]/20 text-[#32C9B5] hover:bg-[#7BC7C0]/40' : 'bg-[#32C9B5]/10 text-[#32C9B5] hover:bg-[#7BC7C0]/30'
                  }`}
                >
                  <FiEdit2 className="h-3 w-3" />
                </button>
                {violations.length > 1 && (
                  <button
                    onClick={() => handleDeleteViolation(violation.id)}
                    className={`p-1 rounded-lg transition-all duration-300 ${
                      dark ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-red-100 text-red-600 hover:bg-red-200'
                    }`}
                  >
                    <FiX className="h-3 w-3" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
      
      <button
        onClick={handleAddViolation}
        className={`w-full p-3 rounded-xl border-2 border-dashed transition-all duration-300 ${
          dark 
            ? 'border-[#32C9B5]/30 text-[#32C9B5] hover:border-[#5BAEA6]/70 hover:bg-[#5BAEA6]/20' 
            : 'border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50'
        }`}
      >
        <span className="flex items-center justify-center space-x-2">
          <FiPlus className="h-4 w-4" />
          <span className="text-sm font-semibold">Add New Violation Reason</span>
        </span>
      </button>
    </div>
  )
}

const StatsByCentre = ({ dataRows, dark }) => {
  const [selectedCentre, setSelectedCentre] = useState('all')
  const [timeRange, setTimeRange] = useState('today')
  
  // Calculate stats for each centre
  const allTotals = dataRows.map(centre => centre.medicare + centre.notMedicare + centre.frustrated + centre.retirement + centre.urdu + centre.poa)
  const maxTotalCalls = Math.max(...allTotals, 1) // Ensure at least 1 to avoid division by zero

  const centreStats = dataRows.map(centre => ({
    name: centre.center,
    medicare: centre.medicare,
    notMedicare: centre.notMedicare,
    frustrated: centre.frustrated,
    retirement: centre.retirement,
    urdu: centre.urdu,
    poa: centre.poa,
    total: centre.medicare + centre.notMedicare + centre.frustrated + centre.retirement + centre.urdu + centre.poa,
    performance: centre.medicare + centre.notMedicare + centre.frustrated + centre.retirement + centre.urdu + centre.poa === 0 
      ? 100 
      : Math.max(0, (1 - (centre.medicare + centre.notMedicare + centre.frustrated + centre.retirement + centre.urdu + centre.poa) / maxTotalCalls) * 100).toFixed(1)
  })).sort((a, b) => b.total - a.total)

  const filteredStats = selectedCentre === 'all' 
    ? centreStats 
    : centreStats.filter(centre => centre.name === selectedCentre)

  const totalStats = {
    medicare: filteredStats.reduce((sum, centre) => sum + centre.medicare, 0),
    notMedicare: filteredStats.reduce((sum, centre) => sum + centre.notMedicare, 0),
    frustrated: filteredStats.reduce((sum, centre) => sum + centre.frustrated, 0),
    retirement: filteredStats.reduce((sum, centre) => sum + centre.retirement, 0),
    urdu: filteredStats.reduce((sum, centre) => sum + centre.urdu, 0),
    poa: filteredStats.reduce((sum, centre) => sum + centre.poa, 0),
    total: filteredStats.reduce((sum, centre) => sum + centre.total, 0)
  }

  const handleDownloadReport = () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')

    canvas.width = 2800
    canvas.height = Math.max(1200, filteredStats.length * 160 + 750)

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
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
      if (dark) {
        gradient.addColorStop(0, '#0f172a')
        gradient.addColorStop(0.2, '#1e293b')
        gradient.addColorStop(0.5, '#334155')
        gradient.addColorStop(0.8, '#475569')
        gradient.addColorStop(1, '#64748b')
      } else {
        gradient.addColorStop(0, '#f8f9fa')
        gradient.addColorStop(0.2, '#e9ecef')
        gradient.addColorStop(0.5, '#dee2e6')
        gradient.addColorStop(0.8, '#ced4da')
        gradient.addColorStop(1, '#A9A9A9')
      }
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = dark ? 'rgba(50, 201, 181, 0.02)' : 'rgba(50, 201, 181, 0.03)'
      for (let i = 0; i < canvas.width; i += 40) {
        for (let j = 0; j < canvas.height; j += 40) {
          ctx.fillRect(i, j, 1, 1)
        }
      }

      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 6
      ctx.strokeRect(0, 0, canvas.width, canvas.height)

      ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.4)' : 'rgba(50, 201, 181, 0.3)'
      ctx.lineWidth = 2
      ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24)

      const cornerSize = 30
      ctx.fillStyle = '#32C9B5'
      ctx.fillRect(0, 0, cornerSize, 6)
      ctx.fillRect(0, 0, 6, cornerSize)
      ctx.fillRect(canvas.width - cornerSize, 0, cornerSize, 6)
      ctx.fillRect(canvas.width - 6, 0, 6, cornerSize)
      ctx.fillRect(0, canvas.height - 6, cornerSize, 6)
      ctx.fillRect(0, canvas.height - cornerSize, 6, cornerSize)
      ctx.fillRect(canvas.width - cornerSize, canvas.height - 6, cornerSize, 6)
      ctx.fillRect(canvas.width - 6, canvas.height - cornerSize, 6, cornerSize)

      const headerGradient = ctx.createLinearGradient(0, 0, canvas.width, 180)
      headerGradient.addColorStop(0, '#0f766e')
      headerGradient.addColorStop(0.2, '#0d9488')
      headerGradient.addColorStop(0.5, '#14b8a6')
      headerGradient.addColorStop(0.8, '#2dd4bf')
      headerGradient.addColorStop(1, '#5eead4')
      ctx.fillStyle = headerGradient
      ctx.fillRect(0, 0, canvas.width, 180)

      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)'
      for (let i = 0; i < canvas.width; i += 60) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i + 30, 0)
        ctx.lineTo(i + 45, 180)
        ctx.lineTo(i + 15, 180)
        ctx.closePath()
        ctx.fill()
      }

      const shadowGradient = ctx.createLinearGradient(0, 180, 0, 200)
      shadowGradient.addColorStop(0, 'rgba(0, 0, 0, 0.3)')
      shadowGradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = shadowGradient
      ctx.fillRect(0, 180, canvas.width, 20)

      const logoAreaSize = 120
      const logoAreaX = 50
      const logoAreaY = 30

      const logoAreaGradient = ctx.createRadialGradient(
        logoAreaX + logoAreaSize / 2, logoAreaY + logoAreaSize / 2, 0,
        logoAreaX + logoAreaSize / 2, logoAreaY + logoAreaSize / 2, logoAreaSize / 2
      )
      logoAreaGradient.addColorStop(0, 'rgba(255, 255, 255, 0.25)')
      logoAreaGradient.addColorStop(1, 'rgba(255, 255, 255, 0.1)')
      ctx.fillStyle = logoAreaGradient

      const radius = 15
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

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'
      ctx.lineWidth = 3
      ctx.stroke()

      const logoSize = 100
      const logoX = logoAreaX + (logoAreaSize - logoSize) / 2
      const logoY = logoAreaY + (logoAreaSize - logoSize) / 2

      if (logoImg.complete && logoImg.naturalWidth > 0) {
        const tempCanvas = document.createElement('canvas')
        const tempCtx = tempCanvas.getContext('2d')
        tempCanvas.width = logoSize
        tempCanvas.height = logoSize

        tempCtx.drawImage(logoImg, 0, 0, logoSize, logoSize)

        const imageData = tempCtx.getImageData(0, 0, logoSize, logoSize)
        const data = imageData.data

        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] > 0) {
            data[i] = 0
            data[i + 1] = 0
            data[i + 2] = 0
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
        ctx.fillStyle = '#000000'
        ctx.font = 'bold 42px Arial'
        ctx.textAlign = 'center'
        ctx.fillText('🚀', logoX + logoSize / 2, logoY + 35)
        ctx.font = 'bold 24px Arial'
        ctx.fillText('MARS', logoX + logoSize / 2, logoY + 65)
        ctx.font = 'bold 16px Arial'
        ctx.fillText('BPO', logoX + logoSize / 2, logoY + 85)
      }

      ctx.textAlign = 'left'
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
      ctx.font = 'bold 56px Arial'
      ctx.fillText('CENTRE PERFORMANCE REPORT', 202, 52)

      ctx.fillStyle = '#000000'
      ctx.font = 'bold 56px Arial'
      ctx.fillText('CENTRE PERFORMANCE REPORT', 200, 50)

      ctx.font = '26px Arial'
      ctx.fillStyle = '#000000'
      ctx.fillText('Comprehensive Centre Analysis & Violation Tracking', 200, 90)

      ctx.strokeStyle = '#000000'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(200, 105)
      ctx.lineTo(500, 105)
      ctx.stroke()

      ctx.textAlign = 'right'
      const statsX = canvas.width - 80

      ctx.fillStyle = '#000000'
      ctx.font = 'bold 24px Arial'
      ctx.fillText(
        `Generated: ${new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })}`,
        statsX,
        50
      )

      ctx.strokeStyle = 'rgba(50, 201, 181, 0.3)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(200, 150)
      ctx.lineTo(canvas.width - 200, 150)
      ctx.stroke()

      ctx.fillStyle = '#32C9B5'
      ctx.beginPath()
      ctx.arc(canvas.width / 2, 150, 6, 0, 2 * Math.PI)
      ctx.fill()

      const cardWidth = 350
      const cardHeight = 120
      const cardSpacing = 40
      const cardsStartX = (canvas.width - (3 * cardWidth + 2 * cardSpacing)) / 2
      const cardsY = 250

      const activeCentres = filteredStats.length
      const totalBadReports = totalStats.total
      const avgPerCentre = activeCentres > 0 ? (totalBadReports / activeCentres).toFixed(1) : '0.0'

      const summaryCards = [
        {
          title: 'Total Reports',
          value: totalBadReports,
          icon: '📊',
          textColor: '#000000',
          accentColor: '#3b82f6',
          gradientStart: 'rgba(59, 130, 246, 0.1)',
          gradientEnd: 'rgba(147, 197, 253, 0.05)'
        },
        {
          title: 'Active Centres',
          value: activeCentres,
          icon: '🎯',
          textColor: '#000000',
          accentColor: '#10b981',
          gradientStart: 'rgba(16, 185, 129, 0.1)',
          gradientEnd: 'rgba(110, 231, 183, 0.05)'
        },
        {
          title: 'Avg per Center',
          value: avgPerCentre,
          icon: '📈',
          textColor: '#000000',
          accentColor: '#f59e0b',
          gradientStart: 'rgba(245, 158, 11, 0.1)',
          gradientEnd: 'rgba(252, 211, 77, 0.05)'
        }
      ]

      summaryCards.forEach((card, index) => {
        const cardX = cardsStartX + index * (cardWidth + cardSpacing)

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'
        ctx.shadowColor = 'rgba(0, 0, 0, 0.1)'
        ctx.shadowBlur = 15
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 8
        ctx.fillRect(cardX, cardsY, cardWidth, cardHeight)

        ctx.shadowColor = 'transparent'
        ctx.shadowBlur = 0
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 0

        const overlayGradient = ctx.createLinearGradient(cardX, cardsY, cardX, cardsY + cardHeight)
        overlayGradient.addColorStop(0, card.gradientStart)
        overlayGradient.addColorStop(1, card.gradientEnd)
        ctx.fillStyle = overlayGradient
        ctx.fillRect(cardX, cardsY, cardWidth, cardHeight)

        ctx.strokeStyle = card.accentColor
        ctx.lineWidth = 2
        ctx.strokeRect(cardX, cardsY, cardWidth, cardHeight)

        const iconSize = 40
        const iconX = cardX + 20
        const iconY = cardsY + 20

        ctx.fillStyle = card.accentColor + '20'
        ctx.beginPath()
        ctx.arc(iconX + iconSize / 2, iconY + iconSize / 2, iconSize / 2 + 5, 0, 2 * Math.PI)
        ctx.fill()

        ctx.strokeStyle = card.accentColor
        ctx.lineWidth = 2
        ctx.stroke()

        ctx.fillStyle = card.accentColor
        ctx.font = 'bold 24px Arial'
        ctx.textAlign = 'center'
        ctx.fillText(card.icon, iconX + iconSize / 2, iconY + iconSize / 2 + 8)

        ctx.fillStyle = card.textColor
        ctx.font = 'bold 18px Arial'
        ctx.textAlign = 'left'
        ctx.fillText(card.title, cardX + 20, cardsY + 90)

        ctx.fillStyle = card.accentColor
        ctx.font = 'bold 36px Arial'
        ctx.textAlign = 'right'
        ctx.fillText(card.value.toString(), cardX + cardWidth - 20, cardsY + 50)

        ctx.textAlign = 'left'
      })

      ctx.strokeStyle = 'rgba(50, 201, 181, 0.3)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(200, cardsY + cardHeight + 50)
      ctx.lineTo(canvas.width - 200, cardsY + cardHeight + 50)
      ctx.stroke()

      ctx.fillStyle = '#32C9B5'
      ctx.beginPath()
      ctx.arc(canvas.width / 2, cardsY + cardHeight + 50, 6, 0, 2 * Math.PI)
      ctx.fill()

      const headers = [
        'Centre Name',
        'Medicare Card',
        'Not Have Medicare A & B',
        'Frustrated',
        'Retirement',
        'Urdu',
        'POA/DM',
        'Total'
      ]
      const columnWidths = [360, 280, 340, 240, 240, 220, 220, 220]
      let xPos = 140
      const headerY = 400
      const headerHeight = 90

      const headerBg = ctx.createLinearGradient(0, headerY, 0, headerY + headerHeight)
      headerBg.addColorStop(0, dark ? '#1e293b' : '#f8fafc')
      headerBg.addColorStop(0.5, dark ? '#334155' : '#f1f5f9')
      headerBg.addColorStop(1, dark ? '#475569' : '#e2e8f0')
      ctx.fillStyle = headerBg
      ctx.fillRect(140, headerY, canvas.width - 280, headerHeight)

      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 4
      ctx.strokeRect(140, headerY, canvas.width - 280, headerHeight)

      ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.3)' : 'rgba(50, 201, 181, 0.2)'
      ctx.lineWidth = 1
      ctx.strokeRect(144, headerY + 4, canvas.width - 288, headerHeight - 8)

      ctx.font = 'bold 28px Arial'
      ctx.fillStyle = '#000000'
      ctx.textAlign = 'center'

      headers.forEach((header, index) => {
        ctx.shadowColor = dark ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.8)'
        ctx.shadowBlur = 2
        ctx.shadowOffsetX = 1
        ctx.shadowOffsetY = 1

        ctx.fillText(header, xPos + columnWidths[index] / 2, headerY + 50)

        ctx.shadowColor = 'transparent'
        ctx.shadowBlur = 0
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 0

        if (index < headers.length - 1) {
          const separatorGradient = ctx.createLinearGradient(0, headerY, 0, headerY + headerHeight)
          separatorGradient.addColorStop(0, 'rgba(50, 201, 181, 0.2)')
          separatorGradient.addColorStop(0.5, '#32C9B5')
          separatorGradient.addColorStop(1, 'rgba(50, 201, 181, 0.2)')
          ctx.strokeStyle = separatorGradient
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(xPos + columnWidths[index], headerY + 5)
          ctx.lineTo(xPos + columnWidths[index], headerY + headerHeight - 5)
          ctx.stroke()
        }

        xPos += columnWidths[index]
      })

      let yPos = 500
      ctx.font = '20px Arial'

      filteredStats.forEach((centre, index) => {
        xPos = 140
        const rowHeight = 140

        const rowGradient = ctx.createLinearGradient(0, yPos, 0, yPos + rowHeight)
        if (index % 2 === 0) {
          if (dark) {
            rowGradient.addColorStop(0, 'rgba(30, 41, 59, 0.4)')
            rowGradient.addColorStop(0.5, 'rgba(51, 65, 85, 0.3)')
            rowGradient.addColorStop(1, 'rgba(71, 85, 105, 0.2)')
          } else {
            rowGradient.addColorStop(0, 'rgba(248, 250, 252, 0.9)')
            rowGradient.addColorStop(0.5, 'rgba(241, 245, 249, 0.8)')
            rowGradient.addColorStop(1, 'rgba(226, 232, 240, 0.7)')
          }
          ctx.fillStyle = rowGradient
          ctx.fillRect(140, yPos, canvas.width - 280, rowHeight)
        } else {
          ctx.fillStyle = dark ? 'rgba(15, 23, 42, 0.2)' : 'rgba(255, 255, 255, 0.5)'
          ctx.fillRect(140, yPos, canvas.width - 280, rowHeight)
        }

        ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.3)' : 'rgba(50, 201, 181, 0.4)'
        ctx.lineWidth = 2
        ctx.strokeRect(140, yPos, canvas.width - 280, rowHeight)

        ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.1)' : 'rgba(50, 201, 181, 0.15)'
        ctx.lineWidth = 1
        ctx.strokeRect(142, yPos + 2, canvas.width - 284, rowHeight - 4)

        const logoSizeRow = 50
        const logoX = xPos + 20
        const logoY = yPos + (rowHeight - logoSizeRow) / 2

        const logoBackgroundRadius = logoSizeRow / 2 + 6
        ctx.fillStyle = '#2AB29F'
        ctx.beginPath()
        ctx.arc(logoX + logoSizeRow / 2, logoY + logoSizeRow / 2, logoBackgroundRadius, 0, 2 * Math.PI)
        ctx.fill()

        ctx.strokeStyle = '#32C9B5'
        ctx.lineWidth = 4
        ctx.stroke()

        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)'
        ctx.shadowBlur = 6
        ctx.shadowOffsetX = 3
        ctx.shadowOffsetY = 3

        if (logoImg.complete && logoImg.naturalWidth > 0) {
          const tempCanvas = document.createElement('canvas')
          const tempCtx = tempCanvas.getContext('2d')
          tempCanvas.width = logoSizeRow - 6
          tempCanvas.height = logoSizeRow - 6

          tempCtx.drawImage(logoImg, 0, 0, logoSizeRow - 6, logoSizeRow - 6)

          const imageData = tempCtx.getImageData(0, 0, logoSizeRow - 6, logoSizeRow - 6)
          const data = imageData.data

          for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] > 0) {
              data[i] = 0
              data[i + 1] = 0
              data[i + 2] = 0
            }
          }

          tempCtx.putImageData(imageData, 0, 0)
          ctx.drawImage(tempCanvas, logoX + 3, logoY + 3)
        } else {
          ctx.fillStyle = '#000000'
          ctx.font = 'bold 28px Arial'
          ctx.textAlign = 'center'
          ctx.fillText('🚀', logoX + logoSizeRow / 2, logoY + logoSizeRow / 2 + 8)
        }

        ctx.shadowColor = 'transparent'
        ctx.shadowBlur = 0
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 0

        ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
        ctx.font = 'bold 32px Arial'
        ctx.textAlign = 'left'

        ctx.shadowColor = dark ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.8)'
        ctx.shadowBlur = 3
        ctx.shadowOffsetX = 2
        ctx.shadowOffsetY = 2
        ctx.fillText(centre.name, logoX + logoSizeRow + 20, yPos + rowHeight / 2 + 8)

        ctx.shadowColor = 'transparent'
        ctx.shadowBlur = 0
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 0

        xPos += columnWidths[0]

        const values = [
          centre.medicare,
          centre.notMedicare,
          centre.frustrated,
          centre.retirement,
          centre.urdu,
          centre.poa,
          centre.total
        ]
        const colors = ['#3b82f6', '#8b5cf6', '#ef4444', '#f59e0b', '#22c55e', '#14b8a6', '#32C9B5']

        values.forEach((value, valueIndex) => {
          const centerX = xPos + columnWidths[valueIndex + 1] / 2
          const isTotal = valueIndex === values.length - 1

          // Draw coloured circle ONLY for Total column
          if (isTotal) {
            const totalHex = getTotalRankColorHex(centre.total)
            const circleRadius = 44
            ctx.fillStyle = totalHex + '30'
            ctx.beginPath()
            ctx.arc(centerX, yPos + rowHeight / 2, circleRadius, 0, 2 * Math.PI)
            ctx.fill()

            ctx.strokeStyle = totalHex
            ctx.lineWidth = 6
            ctx.stroke()

            ctx.fillStyle = '#000000'
          } else {
            ctx.fillStyle = '#000000'
          }

          // Simple bold numbers for all columns
          ctx.font = isTotal ? 'bold 46px Arial' : 'bold 38px Arial'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'

          if (isTotal) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.4)'
            ctx.shadowBlur = 4
            ctx.shadowOffsetX = 2
            ctx.shadowOffsetY = 2
          }

          ctx.fillText(value, centerX, yPos + rowHeight / 2)

          if (isTotal) {
            ctx.shadowColor = 'transparent'
            ctx.shadowBlur = 0
            ctx.shadowOffsetX = 0
            ctx.shadowOffsetY = 0
          }

          xPos += columnWidths[valueIndex + 1]
        })

        yPos += rowHeight + 8
      })

      const footerY = yPos + 120
      const footerHeight = 160

      const footerMainGradient = ctx.createLinearGradient(0, footerY, 0, footerY + footerHeight)
      if (dark) {
        footerMainGradient.addColorStop(0, '#0f172a')
        footerMainGradient.addColorStop(0.3, '#1e293b')
        footerMainGradient.addColorStop(0.7, '#334155')
        footerMainGradient.addColorStop(1, '#475569')
      } else {
        footerMainGradient.addColorStop(0, '#f8fafc')
        footerMainGradient.addColorStop(0.3, '#f1f5f9')
        footerMainGradient.addColorStop(0.7, '#e2e8f0')
        footerMainGradient.addColorStop(1, '#cbd5e1')
      }
      ctx.fillStyle = footerMainGradient
      ctx.fillRect(0, footerY, canvas.width, footerHeight)

      ctx.fillStyle = dark ? 'rgba(50, 201, 181, 0.05)' : 'rgba(50, 201, 181, 0.08)'
      for (let i = 0; i < canvas.width; i += 80) {
        ctx.beginPath()
        ctx.moveTo(i, footerY)
        ctx.lineTo(i + 40, footerY)
        ctx.lineTo(i + 60, footerY + footerHeight)
        ctx.lineTo(i + 20, footerY + footerHeight)
        ctx.closePath()
        ctx.fill()
      }

      const topBorderGradient = ctx.createLinearGradient(0, footerY, canvas.width, footerY)
      topBorderGradient.addColorStop(0, 'rgba(50, 201, 181, 0.3)')
      topBorderGradient.addColorStop(0.5, '#32C9B5')
      topBorderGradient.addColorStop(1, 'rgba(50, 201, 181, 0.3)')
      ctx.strokeStyle = topBorderGradient
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(0, footerY)
      ctx.lineTo(canvas.width, footerY)
      ctx.stroke()

      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 6
      ctx.beginPath()
      ctx.moveTo(0, footerY)
      ctx.lineTo(0, footerY + footerHeight)
      ctx.moveTo(canvas.width, footerY)
      ctx.lineTo(canvas.width, footerY + footerHeight)
      ctx.stroke()

      ctx.strokeStyle = '#32C9B5'
      ctx.lineWidth = 6
      ctx.beginPath()
      ctx.moveTo(0, footerY + footerHeight)
      ctx.lineTo(canvas.width, footerY + footerHeight)
      ctx.stroke()

      ctx.textAlign = 'center'
      ctx.fillStyle = dark ? '#32C9B5' : '#1e293b'
      ctx.font = 'bold 40px Arial'

      ctx.shadowColor = dark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.9)'
      ctx.shadowBlur = 5
      ctx.shadowOffsetX = 3
      ctx.shadowOffsetY = 3
      ctx.fillText('MARS BPO', canvas.width / 2, footerY + 45)

      ctx.shadowColor = 'transparent'
      ctx.shadowBlur = 0
      ctx.shadowOffsetX = 0
      ctx.shadowOffsetY = 0

      ctx.font = 'bold 26px Arial'
      ctx.fillStyle = dark ? '#64748b' : '#475569'
      ctx.fillText('Centre Performance Dashboard', canvas.width / 2, footerY + 75)

      ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.4)' : 'rgba(50, 201, 181, 0.3)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(60, footerY + 100)
      ctx.lineTo(canvas.width - 60, footerY + 100)
      ctx.stroke()

      ctx.textAlign = 'center'
      ctx.font = 'bold 22px Arial'
      ctx.fillStyle = dark ? '#64748b' : '#475569'
      ctx.fillText('📋 CONFIDENTIAL REPORT', canvas.width / 2, footerY + 125)

      ctx.font = '18px Arial'
      ctx.fillText('This document contains sensitive performance data', canvas.width / 2, footerY + 145)

      canvas.toBlob(
        (blob) => {
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = `mars-centre-performance-report-${new Date().toISOString().split('T')[0]}.png`
          document.body.appendChild(a)
          a.click()
          document.body.removeChild(a)
          URL.revokeObjectURL(url)
        },
        'image/png',
        1.0
      )
    }

    setTimeout(() => drawReport(), 100)
  }

  // Group distinct totals in descending order and assign colors: highest red, next orange, all other non-zero yellow (zero always green)
  const getTotalRankColorHex = (total) => {
    if (filteredStats.length === 0) return '#22c55e'
    if (total === 0) return '#22c55e'

    const distinctSorted = [...new Set(
      filteredStats
        .map((c) => c.total)
        .filter((value) => value > 0)
    )].sort((a, b) => b - a)
    const rank = distinctSorted.indexOf(total)

    if (rank === 0) return '#ef4444'   // highest distinct value(s) - red
    if (rank === 1) return '#fb923c'   // next distinct value(s) - orange

    return '#eab308'                   // remaining non-zero - yellow
  }

  const hexToTailwind = (hex, isDark) => {
    const base = hex.toLowerCase()
    const textMap = {
      '#ef4444': isDark ? 'text-red-300' : 'text-red-700',
      '#fb923c': isDark ? 'text-orange-300' : 'text-orange-700',
      '#eab308': isDark ? 'text-yellow-300' : 'text-yellow-700',
      '#22c55e': isDark ? 'text-green-300' : 'text-green-700',
      '#32c9b5': isDark ? 'text-teal-300' : 'text-teal-700'
    }
    const borderBgMap = {
      '#ef4444': 'border-red-500 bg-red-500/10',
      '#fb923c': 'border-orange-400 bg-orange-400/10',
      '#eab308': 'border-yellow-400 bg-yellow-400/10',
      '#22c55e': 'border-green-500 bg-green-500/10',
      '#32c9b5': 'border-teal-500 bg-teal-500/10'
    }
    return { text: textMap[base] || '', borderBg: borderBgMap[base] || '' }
  }

  const getPerformanceColor = (performance) => {
    const value = Number(performance)
    if (value >= 90) return 'text-green-600 dark:text-green-300'
    if (value >= 70) return 'text-yellow-600 dark:text-yellow-300'
    if (value >= 50) return 'text-orange-600 dark:text-orange-300'
    return 'text-red-600 dark:text-red-300'
  }

  const getPerformanceBg = (performance) => {
    const value = Number(performance)
    if (value >= 90) return 'bg-green-100 dark:bg-green-500/10'
    if (value >= 70) return 'bg-yellow-100 dark:bg-yellow-500/10'
    if (value >= 50) return 'bg-orange-100 dark:bg-orange-500/10'
    return 'bg-red-100 dark:bg-red-500/10'
  }

  return (
    <div className="flex-1 p-8 overflow-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className={`text-3xl font-bold mb-2 ${
              dark ? 'text-[#32C9B5]' : 'text-[#111113]'
            }`}>
              Stats by Centre
            </h1>
            <p className={`text-lg ${
              dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'
            }`}>
              Detailed performance metrics for each centre
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Centre Filter */}
            <div className="relative">
              <select
                value={selectedCentre}
                onChange={(e) => setSelectedCentre(e.target.value)}
                className={`appearance-none pl-10 pr-8 py-3 rounded-xl border font-medium transition-all duration-300 ${
                  dark 
                    ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' 
                    : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
                }`}
              >
                <option value="all">All Centres</option>
                {dataRows.map(centre => (
                  <option key={centre.center} value={centre.center}>
                    {centre.center}
                  </option>
                ))}
              </select>
              <FiFilter className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${
                dark ? 'text-[#32C9B5]' : 'text-[#111113]'
              }`} />
            </div>

            {/* Time Range */}
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className={`px-4 py-3 rounded-xl border font-medium transition-all duration-300 ${
                dark 
                  ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' 
                  : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
              }`}
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>

            {/* Download Report Button */}
            <button
              onClick={handleDownloadReport}
              className={`flex items-center px-6 py-3 rounded-xl border font-semibold transition-all duration-300 shadow-lg hover:scale-105 ${
                dark
                  ? 'bg-gradient-to-r from-[#32C9B5] to-[#2AB29F] border-[#32C9B5] text-white hover:from-[#2AB29F] hover:to-[#32C9B5] shadow-[#32C9B5]/20'
                  : 'bg-gradient-to-r from-[#32C9B5] to-[#2AB29F] border-[#32C9B5] text-white hover:from-[#2AB29F] hover:to-[#32C9B5] shadow-[#32C9B5]/20'
              }`}
              title="Download Centre Performance Report"
            >
              <FiDownload className="w-5 h-5 mr-2" />
              Download Report
            </button>

          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className={`p-6 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <FiTarget className={`h-8 w-8 ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`} />
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Active Centres</p>
          <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
            dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
          } bg-clip-text text-transparent`}>
            {filteredStats.filter(centre => centre.total > 0).length}
          </p>
        </div>

        <div className={`p-6 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <FiBarChart2 className={`h-8 w-8 ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`} />
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
          <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Total Bad Reports</p>
          <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
            dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
          } bg-clip-text text-transparent`}>
            {totalStats.total}
          </p>
        </div>

        <div className={`p-6 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <FiTrendingUp className={`h-8 w-8 ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`} />
            <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
          </div>
          <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Medicare Card</p>
          <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
            dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
          } bg-clip-text text-transparent`}>
            {totalStats.medicare}
          </p>
        </div>

        <div className={`p-6 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <FiActivity className={`h-8 w-8 ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`} />
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
          </div>
          <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Avg Performance</p>
          <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
            dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
          } bg-clip-text text-transparent`}>
            {filteredStats.length > 0 ? 
              (filteredStats.reduce((sum, centre) => sum + parseFloat(centre.performance), 0) / filteredStats.length).toFixed(1) 
              : 0}%
          </p>
        </div>
      </div>

      {/* Centre Stats Table */}
      <div className={`rounded-2xl overflow-hidden transition-all duration-500 ${
        dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-white to-[#f8fafc] border border-[#32C9B5]/20'
      }`}>
        <div className={`p-6 border-b ${
          dark ? 'border-[#32C9B5]/20' : 'border-[#32C9B5]/10'
        }`}>
          <h2 className={`text-xl font-bold ${
            dark ? 'text-[#32C9B5]' : 'text-[#111113]'
          }`}>
            Centre Performance Details
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`text-sm font-semibold uppercase tracking-wider ${
                dark ? 'text-[#32C9B5]' : 'text-[#111113]'
              }`}>
                <th className="p-4 text-left">Centre Name</th>
                <th className="p-4 text-center whitespace-nowrap">Medicare Card</th>
                <th className="p-4 text-center whitespace-nowrap">Not Have Medicare A & B</th>
                <th className="p-4 text-center whitespace-nowrap">Frustrated</th>
                <th className="p-4 text-center whitespace-nowrap">Retirement</th>
                <th className="p-4 text-center whitespace-nowrap">Urdu</th>
                <th className="p-4 text-center whitespace-nowrap">POA/DM</th>
                <th className="p-4 text-center whitespace-nowrap">Total</th>
                <th className="p-4 text-center whitespace-nowrap">Performance</th>
              </tr>
            </thead>
            <tbody>
              {filteredStats.map((centre, index) => (
                <tr key={index} className={`border-t transition-all duration-300 hover:opacity-80 ${
                  dark ? 'border-[#32C9B5]/20' : 'border-[#32C9B5]/10'
                }`}>
                  <td className={`p-4 font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        dark ? 'bg-gradient-to-br from-[#32C9B5] to-[#2ba393]' : 'bg-gradient-to-br from-[#32C9B5] to-[#26a896]'
                      } shadow-xl border-2 border-white p-1.5`}>
                        <img 
                          src={marsLogo} 
                          alt="Mars Logo" 
                          className="w-full h-full object-contain rounded-full filter brightness-0 invert-0"
                          style={{ filter: 'brightness(0) saturate(100%)' }}
                        />
                      </div>
                      <span className={`font-bold text-black ${dark ? 'text-white' : 'text-black'}`}>{centre.name}</span>
                    </div>
                  </td>
                  <td className={`p-4 text-center text-lg font-black ${dark ? 'text-white' : 'text-[#111113]'}`}>
                    {centre.medicare}
                  </td>
                  <td className={`p-4 text-center text-lg font-black ${dark ? 'text-white' : 'text-[#111113]'}`}>
                    {centre.notMedicare}
                  </td>
                  <td className={`p-4 text-center text-lg font-black ${dark ? 'text-white' : 'text-[#111113]'}`}>
                    {centre.frustrated}
                  </td>
                  <td className={`p-4 text-center text-lg font-black ${dark ? 'text-white' : 'text-[#111113]'}`}>
                    {centre.retirement}
                  </td>
                  <td className={`p-4 text-center text-lg font-black ${dark ? 'text-white' : 'text-[#111113]'}`}>
                    {centre.urdu}
                  </td>
                  <td className={`p-4 text-center text-lg font-black ${dark ? 'text-white' : 'text-[#111113]'}`}>
                    {centre.poa}
                  </td>
                  <td className="p-4 text-center">
                    {(() => {
                      const hex = getTotalRankColorHex(centre.total)
                      const { text: textClass, borderBg: borderBgClass } = hexToTailwind(hex, dark)
                      return (
                        <span
                          className={`inline-flex items-center justify-center w-11 h-11 rounded-full text-lg font-black border-2 shadow-md ${borderBgClass} ${textClass}`}
                        >
                          {centre.total}
                        </span>
                      )
                    })()}
                  </td>
                  <td className="p-4 text-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getPerformanceColor(centre.performance)} ${getPerformanceBg(centre.performance)}`}>
                      {centre.performance}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reports by Centre Section */}
      <div className={`mt-8 rounded-3xl backdrop-blur-xl border transition-all duration-500 shadow-2xl ${
        dark 
          ? 'bg-[#1a1a2e]/40 border-[#32C9B5]/30 shadow-[#32C9B5]/10' 
          : 'bg-white/95 border-[#32C9B5]/20 shadow-[#32C9B5]/15'
      }`}>
        <div className={`p-8 border-b transition-all duration-500 ${
          dark ? 'border-[#32C9B5]/30' : 'border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className={`text-2xl font-bold bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent`}>
                Reports by Centre
              </h2>
              <p className={`text-base mt-2 ${dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'}`}>
                Violation analysis and compliance reporting
              </p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredStats.map((centre) => (
              <div key={centre.name} className={`p-8 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl border-2 ${
                dark ? 'bg-gradient-to-br from-[#1a1a2e]/80 to-[#111113]/60 border-[#32C9B5]/40 shadow-[#32C9B5]/20' : 'bg-gradient-to-br from-white to-[#f8fafc] border-[#32C9B5]/30 shadow-[#32C9B5]/15'
              }`}>
                {/* Enhanced Header Section */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br shadow-2xl border-2 border-white/20 ${
                      dark ? 'from-[#32C9B5] to-[#2ba393]' : 'from-[#32C9B5] to-[#26a896]'
                    } flex items-center justify-center p-3`}>
                      <img 
                        src={marsLogo} 
                        alt="Mars Logo" 
                        className="w-full h-full object-contain"
                        style={{ filter: 'brightness(0) saturate(100%)' }}
                      />
                    </div>
                    <div className="space-y-1">
                      <h3 className={`text-2xl font-black ${dark ? 'text-white' : 'text-black'}`}>
                        {centre.name}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          dark ? 'bg-[#32C9B5]/20 text-[#32C9B5]' : 'bg-[#32C9B5]/10 text-[#32C9B5]'
                        }`}>
                          Performance Center
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Enhanced Status Badge */}
                  <div className="text-center">
                    <div className={`relative inline-flex items-center justify-center w-24 h-24 rounded-2xl border-4 shadow-xl ${
                      centre.total >= 10
                        ? dark ? 'border-red-500 bg-gradient-to-br from-red-500/20 to-red-600/10' : 'border-red-600 bg-gradient-to-br from-red-50 to-red-100'
                        : centre.total >= 5
                        ? dark ? 'border-yellow-500 bg-gradient-to-br from-yellow-500/20 to-yellow-600/10' : 'border-yellow-600 bg-gradient-to-br from-yellow-50 to-yellow-100'
                        : centre.total > 0
                        ? dark ? 'border-[#32C9B5] bg-gradient-to-br from-[#32C9B5]/20 to-[#2ba393]/10' : 'border-[#32C9B5] bg-gradient-to-br from-[#32C9B5]/5 to-[#26a896]/5'
                        : dark ? 'border-green-500 bg-gradient-to-br from-green-500/20 to-green-600/10' : 'border-green-600 bg-gradient-to-br from-green-50 to-green-100'
                    }`}>
                      <span className={`text-3xl font-black ${
                        centre.total >= 10
                          ? dark ? 'text-red-400' : 'text-red-600'
                          : centre.total >= 5
                          ? dark ? 'text-yellow-400' : 'text-yellow-600'
                          : centre.total > 0
                          ? dark ? 'text-[#32C9B5]' : 'text-[#32C9B5]'
                          : dark ? 'text-green-400' : 'text-green-600'
                      }`}>
                        {centre.total}
                      </span>
                    </div>
                    <p className={`text-sm font-bold mt-3 ${
                      centre.total >= 10
                        ? dark ? 'text-red-400' : 'text-red-600'
                        : centre.total >= 5
                        ? dark ? 'text-yellow-400' : 'text-yellow-600'
                        : centre.total > 0
                        ? dark ? 'text-[#32C9B5]' : 'text-[#32C9B5]'
                        : dark ? 'text-green-400' : 'text-green-600'
                    }`}>
                      {centre.total >= 10 ? 'CRITICAL' : 
                       centre.total >= 5 ? 'WARNING' : 
                       centre.total > 0 ? 'NORMAL' : 'EXCELLENT'}
                    </p>
                  </div>
                </div>

                {/* Professional Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className={`p-4 rounded-xl border-2 ${
                    dark ? 'bg-[#32C9B5]/10 border-[#32C9B5]/30' : 'bg-[#32C9B5]/5 border-[#32C9B5]/20'
                  }`}>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className={`text-sm font-bold ${dark ? 'text-white' : 'text-[#111113]'}`}>Total Bad Calls</span>
                    </div>
                    <p className={`text-2xl font-black ${dark ? 'text-red-400' : 'text-red-600'}`}>
                      {centre.total}
                    </p>
                  </div>
                  
                  <div className={`p-4 rounded-xl border-2 ${
                    dark ? 'bg-[#32C9B5]/10 border-[#32C9B5]/30' : 'bg-[#32C9B5]/5 border-[#32C9B5]/20'
                  }`}>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-3 h-3 bg-[#32C9B5] rounded-full"></div>
                      <span className={`text-sm font-bold ${dark ? 'text-white' : 'text-[#111113]'}`}>Performance Score</span>
                    </div>
                    <p className={`text-2xl font-black ${dark ? 'text-[#32C9B5]' : 'text-[#32C9B5]'}`}>
                      {centre.performance + '%'}
                    </p>
                  </div>
                </div>

                {/* Enhanced Violation Reasons Section */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        dark ? 'bg-[#32C9B5]/20' : 'bg-[#32C9B5]/10'
                      }`}>
                        <span className="text-lg">âš ï¸</span>
                      </div>
                      <h4 className={`text-xl font-black ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>
                        Violation Details
                      </h4>
                    </div>
                    <button className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 shadow-lg ${
                      dark ? 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] text-white hover:from-[#5ee7d4] hover:to-[#32C9B5]' : 'bg-gradient-to-r from-[#32C9B5] to-[#26a896] text-white hover:from-[#26a896] hover:to-[#1f8a7a]'
                    }`}>
                      + Add Reason
                    </button>
                  </div>

                  {/* Professional Violation Breakdown */}
                  <div className={`p-6 rounded-2xl border-2 ${
                    dark ? 'bg-[#1a1a2e]/40 border-[#32C9B5]/20' : 'bg-white/60 border-[#32C9B5]/15'
                  }`}>
                    <EditableViolationReasons 
                      centreName={centre.name}
                      dark={dark}
                      initialValues={[
                        { id: 1, reason: 'Incomplete documentation', count: centre.medicare },
                        { id: 2, reason: 'Missing Medicare information', count: centre.notMedicare },
                        { id: 3, reason: 'Customer service complaints', count: centre.frustrated },
                        { id: 4, reason: 'Retirement account issues', count: centre.retirement },
                        { id: 5, reason: 'Language barrier concerns', count: centre.urdu },
                        { id: 6, reason: 'POA/DM documentation errors', count: centre.poa }
                      ]}
                    />
                  </div>
                </div>

                {/* Compliance Score */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-[#32C9B5]/20">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>
                      Compliance Score
                    </span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                        <div 
                          className={`h-2 rounded-full transition-all duration-700 ${
                            centre.performance >= 80
                              ? 'bg-gradient-to-r from-green-500 to-green-600'
                              : centre.performance >= 60
                              ? 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                              : 'bg-gradient-to-r from-red-500 to-red-600'
                          }`}
                          style={{ width: `${centre.performance}%` }}
                        />
                      </div>
                      <span className={`text-sm font-bold ${
                        centre.performance >= 80
                          ? dark ? 'text-green-400' : 'text-green-600'
                          : centre.performance >= 60
                          ? dark ? 'text-yellow-400' : 'text-yellow-600'
                          : dark ? 'text-red-400' : 'text-red-600'
                      }`}>
                        {centre.performance}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsByCentre
