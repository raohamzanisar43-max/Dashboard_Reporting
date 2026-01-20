import React, { useState, useEffect } from 'react'
import { FiTrendingUp, FiBarChart2, FiActivity, FiTarget, FiFilter, FiEdit2, FiSave, FiX, FiPlus, FiUser, FiUsers, FiEye, FiEyeOff, FiDownload } from 'react-icons/fi'
import marsLogo from './assets/mars logo.png'

const StatsByTeam = ({ dataRows, dark }) => {
  const [selectedTeamLead, setSelectedTeamLead] = useState('all')
  const [selectedLine, setSelectedLine] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [editField, setEditField] = useState('')
  const [editValue, setEditValue] = useState('')
  const [expandedViolations, setExpandedViolations] = useState({})
  const [editingTeam, setEditingTeam] = useState(null)
  
  // Sample team data with team leads, lines, and IDs
  const [teamData, setTeamData] = useState([
    {
      id: 'TM001',
      teamLead: 'Sarah Johnson',
      line: 'D3',
      centre: 'Mars 0.2',
      violations: {
        'Incomplete documentation': 3,
        'Missing Medicare information': 2,
        'Customer service complaints': 1,
        'Retirement account issues': 0,
        'Language barrier concerns': 1,
        'POA/DM documentation errors': 2
      },
      totalViolations: 9,
      performanceScore: 85
    },
    {
      id: 'TM002',
      teamLead: 'Michael Chen',
      line: 'D6',
      centre: 'Silk',
      violations: {
        'Incomplete documentation': 1,
        'Missing Medicare information': 0,
        'Customer service complaints': 3,
        'Retirement account issues': 2,
        'Language barrier concerns': 0,
        'POA/DM documentation errors': 1
      },
      totalViolations: 7,
      performanceScore: 78
    },
    {
      id: 'TM003',
      teamLead: 'Emily Rodriguez',
      line: 'D9',
      centre: 'Arena',
      violations: {
        'Incomplete documentation': 0,
        'Missing Medicare information': 1,
        'Customer service complaints': 0,
        'Retirement account issues': 1,
        'Language barrier concerns': 2,
        'POA/DM documentation errors': 0
      },
      totalViolations: 4,
      performanceScore: 92
    },
    {
      id: 'TM004',
      teamLead: 'David Kim',
      line: 'D3',
      centre: 'Axxon',
      violations: {
        'Incomplete documentation': 2,
        'Missing Medicare information': 3,
        'Customer service complaints': 2,
        'Retirement account issues': 1,
        'Language barrier concerns': 0,
        'POA/DM documentation errors': 1
      },
      totalViolations: 9,
      performanceScore: 76
    },
    {
      id: 'TM005',
      teamLead: 'Jessica Martinez',
      line: 'D6',
      centre: 'Easylead',
      violations: {
        'Incomplete documentation': 0,
        'Missing Medicare information': 0,
        'Customer service complaints': 1,
        'Retirement account issues': 0,
        'Language barrier concerns': 1,
        'POA/DM documentation errors': 0
      },
      totalViolations: 2,
      performanceScore: 96
    },
    {
      id: 'TM006',
      teamLead: 'Robert Taylor',
      line: 'D9',
      centre: 'Saddar',
      violations: {
        'Incomplete documentation': 4,
        'Missing Medicare information': 2,
        'Customer service complaints': 3,
        'Retirement account issues': 2,
        'Language barrier concerns': 1,
        'POA/DM documentation errors': 3
      },
      totalViolations: 15,
      performanceScore: 65
    }
  ])

  // Get unique team leads and lines for filters
  const teamLeads = [...new Set(teamData.map(team => team.teamLead))]
  const lines = [...new Set(teamData.map(team => team.line))]

  // Filter data based on selections
  const filteredTeamData = teamData.filter(team => {
    const teamLeadMatch = selectedTeamLead === 'all' || team.teamLead === selectedTeamLead
    const lineMatch = selectedLine === 'all' || team.line === selectedLine
    return teamLeadMatch && lineMatch
  })

  // Calculate totals
  const totalStats = {
    totalViolations: filteredTeamData.reduce((sum, team) => sum + team.totalViolations, 0),
    averagePerformance: filteredTeamData.length > 0 
      ? (filteredTeamData.reduce((sum, team) => sum + team.performanceScore, 0) / filteredTeamData.length).toFixed(1)
      : 0,
    totalTeams: filteredTeamData.length
  }

  const getPerformanceColor = (score) => {
    if (score >= 90) return dark ? 'text-green-400' : 'text-green-600'
    if (score >= 80) return dark ? 'text-[#32C9B5]' : 'text-[#32C9B5]'
    if (score >= 70) return dark ? 'text-yellow-400' : 'text-yellow-600'
    return dark ? 'text-red-400' : 'text-red-600'
  }

  const getPerformanceBg = (score) => {
    if (score >= 90) return dark ? 'bg-green-500/20' : 'bg-green-100'
    if (score >= 80) return dark ? 'bg-[#32C9B5]/20' : 'bg-[#32C9B5]/10'
    if (score >= 70) return dark ? 'bg-yellow-500/20' : 'bg-yellow-100'
    return dark ? 'bg-red-500/20' : 'bg-red-100'
  }

  const getViolationSeverity = (count) => {
    if (count >= 5) return { color: 'red', label: 'Critical' }
    if (count >= 3) return { color: 'yellow', label: 'Warning' }
    if (count > 0) return { color: 'blue', label: 'Normal' }
    return { color: 'green', label: 'Excellent' }
  }

  // Edit functionality
  const handleEdit = (id, field, currentValue) => {
    setEditingId(id)
    setEditField(field)
    setEditValue(currentValue)
  }

  const handleSave = () => {
    if (editingId && editField) {
      setTeamData(prev => prev.map(team => {
        if (team.id === editingId) {
          if (editField === 'teamLead') {
            return { ...team, teamLead: editValue }
          } else if (editField === 'line') {
            return { ...team, line: editValue }
          } else if (editField === 'centre') {
            return { ...team, centre: editValue }
          } else if (editField === 'id') {
            return { ...team, id: editValue }
          } else if (editField === 'performanceScore') {
            return { ...team, performanceScore: parseInt(editValue) || 0 }
          }
        }
        return team
      }))
    }
    setEditingId(null)
    setEditField('')
    setEditValue('')
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditField('')
    setEditValue('')
  }

  const handleAddViolationReason = (teamId) => {
    console.log('Adding violation reason for team:', teamId)
    setTeamData(prev => prev.map(team => {
      if (team.id === teamId) {
        // Generate a unique violation reason name
        let counter = 1
        let newReasonName = 'New violation reason'
        while (team.violations.hasOwnProperty(newReasonName)) {
          newReasonName = `New violation reason ${counter}`
          counter++
        }
        
        console.log('Generated new reason name:', newReasonName)
        const newViolations = { ...team.violations, [newReasonName]: 0 }
        const newTotal = Object.values(newViolations).reduce((sum, count) => sum + count, 0)
        console.log('Updated team data for:', team.id, 'New violations:', newViolations)
        return { ...team, violations: newViolations, totalViolations: newTotal }
      }
      return team
    }))
    
    // Automatically expand the violations view for the team that just added a new reason
    setExpandedViolations(prev => ({
      ...prev,
      [teamId]: true
    }))
    console.log('Expanded violations for team:', teamId)
  }

  const handleEditViolationReason = (teamId, oldReason, newReason) => {
    setTeamData(prev => prev.map(team => {
      if (team.id === teamId) {
        const newViolations = { ...team.violations }
        const count = newViolations[oldReason]
        delete newViolations[oldReason]
        newViolations[newReason] = count
        return { ...team, violations: newViolations }
      }
      return team
    }))
  }

  const handleDeleteViolationReason = (teamId, reason) => {
    setTeamData(prev => prev.map(team => {
      if (team.id === teamId) {
        const newViolations = { ...team.violations }
        delete newViolations[reason]
        const newTotal = Object.values(newViolations).reduce((sum, count) => sum + count, 0)
        return { ...team, violations: newViolations, totalViolations: newTotal }
      }
      return team
    }))
  }

  const handleEditViolationCount = (teamId, reason, newCount) => {
    setTeamData(prev => prev.map(team => {
      if (team.id === teamId) {
        const newViolations = { ...team.violations, [reason]: parseInt(newCount) || 0 }
        const newTotal = Object.values(newViolations).reduce((sum, count) => sum + count, 0)
        return { ...team, violations: newViolations, totalViolations: newTotal }
      }
      return team
    }))
  }

  const handleDeleteTeam = (teamId) => {
    setTeamData(prev => prev.filter(team => team.id !== teamId))
  }

  const handleAddTeam = () => {
    // Generate a unique team ID
    let counter = 1
    let newTeamId = `TM${String(counter).padStart(3, '0')}`
    while (teamData.some(team => team.id === newTeamId)) {
      counter++
      newTeamId = `TM${String(counter).padStart(3, '0')}`
    }

    const newTeam = {
      id: newTeamId,
      teamLead: 'New Team Lead',
      line: 'D1',
      centre: 'New Centre',
      violations: {
        'Incomplete documentation': 0,
        'Missing Medicare information': 0,
        'Customer service complaints': 0,
        'Retirement account issues': 0,
        'Language barrier concerns': 0,
        'POA/DM documentation errors': 0
      },
      totalViolations: 0,
      performanceScore: 100
    }

    setTeamData(prev => [...prev, newTeam])
  }

  const handleEditTeam = (teamId) => {
    setEditingTeam(teamId)
    // Automatically expand violations for editing
    setExpandedViolations(prev => ({
      ...prev,
      [teamId]: true
    }))
  }

  const handleSaveTeam = () => {
    setEditingTeam(null)
    setEditingId(null)
    setEditField('')
    setEditValue('')
  }

  const handleCancelTeam = () => {
    setEditingTeam(null)
    setEditingId(null)
    setEditField('')
    setEditValue('')
  }

  const handleDownloadReport = () => {
    // Create a canvas element
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    // Set canvas size for professional layout
    canvas.width = 1400
    canvas.height = Math.max(800, filteredTeamData.length * 140 + 300)
    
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
    const headerGradient = ctx.createLinearGradient(0, 0, canvas.width, 140)
    headerGradient.addColorStop(0, '#30C2AE')
    headerGradient.addColorStop(0.3, '#2ba393')
    headerGradient.addColorStop(0.7, '#26a085')
    headerGradient.addColorStop(1, '#1e7a6b')
    ctx.fillStyle = headerGradient
    ctx.fillRect(0, 0, canvas.width, 140)
    
    // Header shadow effect
    const shadowGradient = ctx.createLinearGradient(0, 140, 0, 150)
    shadowGradient.addColorStop(0, 'rgba(0, 0, 0, 0.2)')
    shadowGradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = shadowGradient
    ctx.fillRect(0, 140, canvas.width, 10)
    
    // Company logo area with enhanced styling
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'
    ctx.fillRect(40, 15, 90, 90)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
    ctx.lineWidth = 2
    ctx.strokeRect(40, 15, 90, 90)
    
    // Draw Mars logo with black color filter
    if (logoImg.complete && logoImg.naturalWidth > 0) {
      // Create a temporary canvas to apply black filter to the logo
      const tempCanvas = document.createElement('canvas')
      const tempCtx = tempCanvas.getContext('2d')
      tempCanvas.width = 80
      tempCanvas.height = 80
      
      // Draw the original logo
      tempCtx.drawImage(logoImg, 0, 0, 80, 80)
      
      // Apply black filter by getting image data and making it black
      const imageData = tempCtx.getImageData(0, 0, 80, 80)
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
      ctx.drawImage(tempCanvas, 45, 20)
    } else {
      // Fallback Mars logo design - BLACK as requested
      ctx.fillStyle = '#000000'  // Changed to black
      ctx.font = 'bold 32px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('🚀', 85, 50)
      ctx.font = 'bold 18px Arial'
      ctx.fillText('MARS', 85, 75)
      ctx.font = 'bold 12px Arial'
      ctx.fillText('BPO', 85, 92)
    }
    
    // Add decorative elements
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)'
    for (let i = 0; i < 5; i++) {
      ctx.beginPath()
      ctx.arc(canvas.width - 100 + i * 15, 30 + i * 10, 3, 0, 2 * Math.PI)
      ctx.fill()
    }
    
    // Main title - BLACK as requested
    ctx.textAlign = 'left'
    ctx.fillStyle = '#000000'  // Changed to black
    ctx.font = 'bold 36px Arial'
    ctx.fillText('TEAM PERFORMANCE REPORT', 160, 35)
    
    // Subtitle and date - BLACK as requested
    ctx.font = '18px Arial'
    ctx.fillStyle = '#000000'  // Changed to black
    ctx.fillText('Comprehensive Team Analysis & Metrics', 160, 75)
    
    // Date and stats in top right - BLACK as requested
    ctx.textAlign = 'right'
    ctx.fillStyle = '#000000'  // Changed to black
    ctx.font = 'bold 16px Arial'
    ctx.fillText(`Generated: ${new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })}`, canvas.width - 50, 40)
    ctx.font = '14px Arial'
    ctx.fillText(`Total Teams: ${filteredTeamData.length}`, canvas.width - 50, 65)
    ctx.fillText(`Avg Performance: ${Math.round(filteredTeamData.reduce((sum, team) => sum + team.performanceScore, 0) / filteredTeamData.length)}%`, canvas.width - 50, 85)
    
    // Table headers with professional styling
    const headers = ['Team Lead', 'Line', 'Team ID', 'Centre', 'Violation Reasons', 'Performance']
    const columnWidths = [180, 100, 120, 140, 480, 180]
    let xPos = 50
    const headerY = 170
    
    // Header background
    const headerBg = ctx.createLinearGradient(0, headerY, 0, headerY + 50)
    headerBg.addColorStop(0, dark ? '#1e293b' : '#f1f5f9')
    headerBg.addColorStop(1, dark ? '#334155' : '#e2e8f0')
    ctx.fillStyle = headerBg
    ctx.fillRect(50, headerY, canvas.width - 100, 50)
    
    // Header border
    ctx.strokeStyle = '#32C9B5'
    ctx.lineWidth = 2
    ctx.strokeRect(50, headerY, canvas.width - 100, 50)
    
    ctx.font = 'bold 16px Arial'
    ctx.fillStyle = dark ? '#32C9B5' : '#1e293b'
    ctx.textAlign = 'center'
    
    headers.forEach((header, index) => {
      ctx.fillText(header, xPos + columnWidths[index] / 2, headerY + 20)
      
      // Vertical separators
      if (index < headers.length - 1) {
        ctx.strokeStyle = '#32C9B5'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(xPos + columnWidths[index], headerY)
        ctx.lineTo(xPos + columnWidths[index], headerY + 50)
        ctx.stroke()
      }
      
      xPos += columnWidths[index]
    })
    
    // Data rows with enhanced styling
    let yPos = 230
    ctx.font = '14px Arial'
    ctx.textAlign = 'left'
    
    filteredTeamData.forEach((team, index) => {
      xPos = 50
      const violationCount = Object.keys(team.violations).length
      const rowHeight = Math.max(80, violationCount * 18 + 40)
      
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
        ctx.fillRect(50, yPos, canvas.width - 100, rowHeight)
      }
      
      // Row border
      ctx.strokeStyle = dark ? 'rgba(50, 201, 181, 0.2)' : 'rgba(50, 201, 181, 0.3)'
      ctx.lineWidth = 1
      ctx.strokeRect(50, yPos, canvas.width - 100, rowHeight)
      
      ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
      
      // Team Lead with icon - centered
      ctx.font = 'bold 16px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('👤', xPos + columnWidths[0] / 2 - 50, yPos + 20)
      ctx.fillText(team.teamLead, xPos + columnWidths[0] / 2, yPos + 45)
      xPos += columnWidths[0]
      
      // Line with professional oval badge styling - centered
      ctx.font = 'bold 14px Arial'
      const badgeWidth = 80
      const badgeHeight = 35
      const badgeX = xPos + (columnWidths[1] - badgeWidth) / 2
      const badgeY = yPos + 12
      const radius = badgeHeight / 2
      
      // Create oval/rounded rectangle path
      ctx.beginPath()
      ctx.moveTo(badgeX + radius, badgeY)
      ctx.lineTo(badgeX + badgeWidth - radius, badgeY)
      ctx.quadraticCurveTo(badgeX + badgeWidth, badgeY, badgeX + badgeWidth, badgeY + radius)
      ctx.lineTo(badgeX + badgeWidth, badgeY + badgeHeight - radius)
      ctx.quadraticCurveTo(badgeX + badgeWidth, badgeY + badgeHeight, badgeX + badgeWidth - radius, badgeY + badgeHeight)
      ctx.lineTo(badgeX + radius, badgeY + badgeHeight)
      ctx.quadraticCurveTo(badgeX, badgeY + badgeHeight, badgeX, badgeY + badgeHeight - radius)
      ctx.lineTo(badgeX, badgeY + radius)
      ctx.quadraticCurveTo(badgeX, badgeY, badgeX + radius, badgeY)
      ctx.closePath()
      
      // Badge background - professional white/light
      ctx.fillStyle = dark ? '#f8fafc' : '#ffffff'
      ctx.fill()
      
      // Badge border with requested color
      ctx.strokeStyle = '#2FC2AF'
      ctx.lineWidth = 3
      ctx.stroke()
      
      // Badge text - black and bold
      ctx.fillStyle = '#000000'
      ctx.textAlign = 'center'
      ctx.font = 'bold 16px Arial'
      ctx.fillText(team.line, badgeX + badgeWidth / 2, badgeY + badgeHeight / 2 + 5)
      
      // Underline content - professional line under badge
      ctx.strokeStyle = '#2FC2AF'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(badgeX + 10, badgeY + badgeHeight + 8)
      ctx.lineTo(badgeX + badgeWidth - 10, badgeY + badgeHeight + 8)
      ctx.stroke()
      
      xPos += columnWidths[1]
      
      // Team ID - centered
      ctx.fillStyle = dark ? '#cbd5e1' : '#475569'
      ctx.font = 'bold 14px monospace'
      ctx.textAlign = 'center'
      ctx.fillText(team.id, xPos + columnWidths[2] / 2, yPos + 30)
      xPos += columnWidths[2]
      
      // Centre with professional oval badge styling - centered
      ctx.font = 'bold 12px Arial'
      const centreBadgeWidth = 120
      const centreBadgeHeight = 35
      const centreBadgeX = xPos + (columnWidths[3] - centreBadgeWidth) / 2
      const centreBadgeY = yPos + 12
      const centreRadius = centreBadgeHeight / 2
      
      // Create oval/rounded rectangle path for centre
      ctx.beginPath()
      ctx.moveTo(centreBadgeX + centreRadius, centreBadgeY)
      ctx.lineTo(centreBadgeX + centreBadgeWidth - centreRadius, centreBadgeY)
      ctx.quadraticCurveTo(centreBadgeX + centreBadgeWidth, centreBadgeY, centreBadgeX + centreBadgeWidth, centreBadgeY + centreRadius)
      ctx.lineTo(centreBadgeX + centreBadgeWidth, centreBadgeY + centreBadgeHeight - centreRadius)
      ctx.quadraticCurveTo(centreBadgeX + centreBadgeWidth, centreBadgeY + centreBadgeHeight, centreBadgeX + centreBadgeWidth - centreRadius, centreBadgeY + centreBadgeHeight)
      ctx.lineTo(centreBadgeX + centreRadius, centreBadgeY + centreBadgeHeight)
      ctx.quadraticCurveTo(centreBadgeX, centreBadgeY + centreBadgeHeight, centreBadgeX, centreBadgeY + centreBadgeHeight - centreRadius)
      ctx.lineTo(centreBadgeX, centreBadgeY + centreRadius)
      ctx.quadraticCurveTo(centreBadgeX, centreBadgeY, centreBadgeX + centreRadius, centreBadgeY)
      ctx.closePath()
      
      // Centre badge background - professional gradient
      const centreGradient = ctx.createLinearGradient(centreBadgeX, centreBadgeY, centreBadgeX, centreBadgeY + centreBadgeHeight)
      centreGradient.addColorStop(0, '#ffffff')
      centreGradient.addColorStop(1, '#f8fafc')
      ctx.fillStyle = centreGradient
      ctx.fill()
      
      // Centre badge border with professional color
      ctx.strokeStyle = '#2FC2AF'
      ctx.lineWidth = 3
      ctx.stroke()
      
      // Professional Mars logo in circle with teal background
      const logoCircleSize = 24
      const logoCircleX = centreBadgeX + 8
      const logoCircleY = centreBadgeY + (centreBadgeHeight - logoCircleSize) / 2
      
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
        ctx.font = 'bold 12px Arial'
        ctx.textAlign = 'center'
        ctx.fillText('🚀', logoCircleX + logoCircleSize/2, logoCircleY + logoCircleSize/2 + 3)
      }
      
      // Centre text - black and bold, positioned after logo
      ctx.fillStyle = '#000000'
      ctx.textAlign = 'left'
      ctx.font = 'bold 12px Arial'
      ctx.fillText(team.centre, logoCircleX + logoCircleSize + 8, centreBadgeY + centreBadgeHeight / 2 + 4)
      
      // Professional underline for centre
      ctx.strokeStyle = '#2FC2AF'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(centreBadgeX + 15, centreBadgeY + centreBadgeHeight + 8)
      ctx.lineTo(centreBadgeX + centreBadgeWidth - 15, centreBadgeY + centreBadgeHeight + 8)
      ctx.stroke()
      
      // Additional decorative elements for centre
      ctx.fillStyle = 'rgba(47, 194, 175, 0.1)'
      ctx.beginPath()
      ctx.arc(centreBadgeX + centreBadgeWidth - 15, centreBadgeY + 8, 4, 0, 2 * Math.PI)
      ctx.fill()
      
      xPos += columnWidths[3]
      
      // Violation Reasons with perfect alignment
      let violationY = yPos + 25
      ctx.font = 'bold 12px Arial'
      
      // Calculate center alignment for violations
      const violationColumnCenter = xPos + columnWidths[4] / 2
      const maxViolationWidth = columnWidths[4] - 60
      
      if (Object.keys(team.violations).length > 0) {
        Object.entries(team.violations).forEach(([reason, count], vIndex) => {
          // Perfect bullet alignment - centered in column
          const bulletX = violationColumnCenter - maxViolationWidth / 2 + 10
          const textX = bulletX + 15
          
          // Professional bullet point
          ctx.fillStyle = '#32C9B5'
          ctx.beginPath()
          ctx.arc(bulletX, violationY - 3, 3, 0, 2 * Math.PI)
          ctx.fill()
          
          // Add bullet shadow for depth
          ctx.fillStyle = 'rgba(50, 201, 181, 0.3)'
          ctx.beginPath()
          ctx.arc(bulletX + 1, violationY - 2, 3, 0, 2 * Math.PI)
          ctx.fill()
          
          // Violation text with perfect alignment
          ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
          ctx.textAlign = 'left'
          ctx.font = 'bold 12px Arial'
          
          // Wrap long text if needed
          if (reason.length > 35) {
            const words = reason.split(' ')
            let line = ''
            let lineY = violationY
            
            words.forEach((word, wordIndex) => {
              const testLine = line + word + ' '
              const metrics = ctx.measureText(testLine)
              
              if (metrics.width > maxViolationWidth - 20 && line !== '') {
                ctx.fillText(line.trim(), textX, lineY)
                line = word + ' '
                lineY += 14
              } else {
                line = testLine
              }
            })
            ctx.fillText(line.trim(), textX, lineY)
            violationY += Math.ceil(words.length / 6) * 14 + 6
          } else {
            ctx.fillText(reason, textX, violationY)
            violationY += 16
          }
        })
      } else {
        ctx.fillStyle = '#10b981'
        ctx.textAlign = 'center'
        ctx.font = 'bold 14px Arial'
        ctx.fillText('✓ No violations recorded', violationColumnCenter, yPos + 35)
      }
      
      xPos += columnWidths[4]
      
      // Performance with enhanced visualization - centered
      const perfColumnCenter = xPos + columnWidths[5] / 2
      const perfY = yPos + 20
      
      // Performance percentage - centered
      ctx.font = 'bold 18px Arial'
      ctx.fillStyle = team.performanceScore >= 90 ? '#10b981' : 
                     team.performanceScore >= 80 ? '#32C9B5' :
                     team.performanceScore >= 70 ? '#f59e0b' : '#ef4444'
      ctx.textAlign = 'center'
      ctx.fillText(`${team.performanceScore}%`, perfColumnCenter, perfY)
      
      // Performance bar background - centered
      const barWidth = 120
      const barHeight = 12
      const barX = perfColumnCenter - barWidth / 2
      ctx.fillStyle = dark ? '#374151' : '#e5e7eb'
      ctx.fillRect(barX, perfY + 25, barWidth, barHeight)
      
      // Performance bar fill with gradient
      const fillWidth = (team.performanceScore / 100) * barWidth
      const perfGradient = ctx.createLinearGradient(barX, perfY + 25, barX + fillWidth, perfY + 25)
      
      if (team.performanceScore >= 90) {
        perfGradient.addColorStop(0, '#10b981')
        perfGradient.addColorStop(1, '#059669')
      } else if (team.performanceScore >= 80) {
        perfGradient.addColorStop(0, '#32C9B5')
        perfGradient.addColorStop(1, '#2ba393')
      } else if (team.performanceScore >= 70) {
        perfGradient.addColorStop(0, '#f59e0b')
        perfGradient.addColorStop(1, '#d97706')
      } else {
        perfGradient.addColorStop(0, '#ef4444')
        perfGradient.addColorStop(1, '#dc2626')
      }
      
      ctx.fillStyle = perfGradient
      ctx.fillRect(barX, perfY + 25, fillWidth, barHeight)
      
      // Performance status text - centered, lower and darker
      ctx.font = 'bold 11px Arial'
      ctx.fillStyle = dark ? '#475569' : '#374151'  // Darker colors
      const status = team.performanceScore >= 90 ? 'Excellent' :
                    team.performanceScore >= 80 ? 'Good' :
                    team.performanceScore >= 70 ? 'Average' : 'Needs Improvement'
      ctx.textAlign = 'center'
      ctx.fillText(status, perfColumnCenter, perfY + 52)  // Moved down by 7px
      
      yPos += rowHeight + 5
    })
    
    // Footer with branding
    const footerY = yPos + 30
    ctx.fillStyle = dark ? 'rgba(50, 201, 181, 0.1)' : 'rgba(50, 201, 181, 0.05)'
    ctx.fillRect(0, footerY, canvas.width, 60)
    
    ctx.font = '14px Arial'
    ctx.fillStyle = dark ? '#64748b' : '#475569'
    ctx.textAlign = 'center'
    ctx.fillText('Mars BPO - Confidential Report', canvas.width / 2, footerY + 25)
    ctx.font = '12px Arial'
    ctx.fillText('This report contains sensitive performance data', canvas.width / 2, footerY + 45)
    
    // Convert canvas to blob and download
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `mars-team-performance-report-${new Date().toISOString().split('T')[0]}.png`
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
      {/* Professional Header Section */}
      <div className={`rounded-3xl backdrop-blur-xl border transition-all duration-500 shadow-2xl mb-8 ${
        dark 
          ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border-[#32C9B5]/30 shadow-[#32C9B5]/10' 
          : 'bg-gradient-to-br from-white/95 to-[#f8fafc]/95 border-[#32C9B5]/20 shadow-[#32C9B5]/15'
      }`}>
        <div className="p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-[#32C9B5] to-[#2ba393] flex items-center justify-center shadow-2xl`}>
                <FiUsers className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className={`text-4xl font-black bg-gradient-to-r ${
                  dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
                } bg-clip-text text-transparent mb-2`}>
                  Stats by Team
                </h1>
                <p className={`text-lg ${
                  dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'
                }`}>
                  Comprehensive team performance metrics and violation analysis
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Team Lead Filter */}
              <div className="relative">
                <select
                  value={selectedTeamLead}
                  onChange={(e) => setSelectedTeamLead(e.target.value)}
                  className={`appearance-none pl-12 pr-10 py-4 rounded-2xl border-2 font-semibold transition-all duration-300 shadow-lg ${
                    dark 
                      ? 'bg-[#1a1a2e]/80 border-[#32C9B5]/40 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-4 focus:ring-[#32C9B5]/20 hover:bg-[#5BAEA6]/20' 
                      : 'bg-white/90 border-[#32C9B5]/40 text-[#111113] focus:border-[#32C9B5] focus:ring-4 focus:ring-[#32C9B5]/20 hover:bg-[#5BAEA6]/15'
                  }`}
                >
                  <option value="all">All Team Leads</option>
                  {teamLeads.map(lead => (
                    <option key={lead} value={lead}>{lead}</option>
                  ))}
                </select>
                <FiUser className={`absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 ${
                  dark ? 'text-[#32C9B5]' : 'text-[#111113]'
                }`} />
              </div>

              {/* Line Filter */}
              <div className="relative">
                <select
                  value={selectedLine}
                  onChange={(e) => setSelectedLine(e.target.value)}
                  className={`appearance-none pl-12 pr-10 py-4 rounded-2xl border-2 font-semibold transition-all duration-300 shadow-lg ${
                    dark 
                      ? 'bg-[#1a1a2e]/80 border-[#32C9B5]/40 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-4 focus:ring-[#32C9B5]/20 hover:bg-[#5BAEA6]/20' 
                      : 'bg-white/90 border-[#32C9B5]/40 text-[#111113] focus:border-[#32C9B5] focus:ring-4 focus:ring-[#32C9B5]/20 hover:bg-[#5BAEA6]/15'
                  }`}
                >
                  <option value="all">All Lines</option>
                  {lines.map(line => (
                    <option key={line} value={line}>{line}</option>
                  ))}
                </select>
                <FiTarget className={`absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 ${
                  dark ? 'text-[#32C9B5]' : 'text-[#111113]'
                }`} />
              </div>

              {/* Add Team Button */}
              <button
                onClick={handleAddTeam}
                className={`flex items-center px-6 py-4 rounded-2xl border-2 font-semibold transition-all duration-300 shadow-lg hover:scale-105 ${
                  dark 
                    ? 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] border-[#32C9B5] text-white hover:from-[#2ba393] hover:to-[#32C9B5] shadow-[#32C9B5]/20' 
                    : 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] border-[#32C9B5] text-white hover:from-[#2ba393] hover:to-[#32C9B5] shadow-[#32C9B5]/20'
                }`}
                title="Add New Team"
              >
                <FiPlus className="w-5 h-5 mr-2" />
                Add Team
              </button>

              {/* Download Report Button */}
              <button
                onClick={handleDownloadReport}
                className={`flex items-center px-6 py-4 rounded-2xl border-2 font-semibold transition-all duration-300 shadow-lg hover:scale-105 ${
                  dark 
                    ? 'bg-gradient-to-r from-purple-600 to-purple-700 border-purple-600 text-white hover:from-purple-500 hover:to-purple-600 shadow-purple-600/20' 
                    : 'bg-gradient-to-r from-purple-600 to-purple-700 border-purple-600 text-white hover:from-purple-500 hover:to-purple-600 shadow-purple-600/20'
                }`}
                title="Download Team Performance Report"
              >
                <FiDownload className="w-5 h-5 mr-2" />
                Download Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Summary Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div className={`group p-8 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl border-2 ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/80 to-[#111113]/80 border-[#32C9B5]/30 hover:border-[#32C9B5]/50' : 'bg-gradient-to-br from-white/95 to-[#32C9B5]/5 border-[#32C9B5]/20 hover:border-[#32C9B5]/40'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-bold uppercase tracking-wider mb-3 ${dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'}`}>Total Teams</p>
              <p className={`text-5xl font-black mb-2 bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent`}>
                {totalStats.totalTeams}
              </p>
              <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]/60' : 'text-[#111113]/60'}`}>
                Active Teams
              </p>
            </div>
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
              dark ? 'from-[#32C9B5]/20 to-[#2ba393]/10' : 'from-[#32C9B5]/15 to-[#26a896]/10'
            } flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-xl`}>
              <FiUsers className={`h-8 w-8 ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`} />
            </div>
          </div>
        </div>

        <div className={`group p-8 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl border-2 ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/80 to-[#111113]/80 border-[#32C9B5]/30 hover:border-[#32C9B5]/50' : 'bg-gradient-to-br from-white/95 to-[#32C9B5]/5 border-[#32C9B5]/20 hover:border-[#32C9B5]/40'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-bold uppercase tracking-wider mb-3 ${dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'}`}>Total Violations</p>
              <p className={`text-5xl font-black mb-2 bg-gradient-to-r ${
                dark ? 'from-[#f59e0b] to-[#fbbf24]' : 'from-[#d97706] to-[#f59e0b]'
              } bg-clip-text text-transparent`}>
                {totalStats.totalViolations}
              </p>
              <p className={`text-sm font-semibold ${dark ? 'text-[#f59e0b]/60' : 'text-[#d97706]/60'}`}>
                Across All Teams
              </p>
            </div>
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
              dark ? 'from-[#f59e0b]/20 to-[#d97706]/10' : 'from-[#d97706]/15 to-[#f59e0b]/10'
            } flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-xl`}>
              <FiActivity className={`h-8 w-8 ${dark ? 'text-[#f59e0b]' : 'text-[#d97706]'}`} />
            </div>
          </div>
        </div>

        <div className={`group p-8 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl border-2 ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/80 to-[#111113]/80 border-[#32C9B5]/30 hover:border-[#32C9B5]/50' : 'bg-gradient-to-br from-white/95 to-[#32C9B5]/5 border-[#32C9B5]/20 hover:border-[#32C9B5]/40'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-bold uppercase tracking-wider mb-3 ${dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'}`}>Avg Performance</p>
              <p className={`text-5xl font-black mb-2 bg-gradient-to-r ${
                dark ? 'from-[#10b981] to-[#34d399]' : 'from-[#059669] to-[#10b981]'
              } bg-clip-text text-transparent`}>
                {totalStats.averagePerformance}%
              </p>
              <p className={`text-sm font-semibold ${dark ? 'text-[#10b981]/60' : 'text-[#059669]/60'}`}>
                Team Average
              </p>
            </div>
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
              dark ? 'from-[#10b981]/20 to-[#059669]/10' : 'from-[#059669]/15 to-[#10b981]/10'
            } flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-xl`}>
              <FiTrendingUp className={`h-8 w-8 ${dark ? 'text-[#10b981]' : 'text-[#059669]'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Team Reports Table */}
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
              <h2 className={`text-3xl font-black bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent mb-2`}>
                Team Performance Reports
              </h2>
              <p className={`text-lg ${dark ? 'text-[#32C9B5]/70' : 'text-[#111113]/60'}`}>
                Comprehensive team analysis with editable performance metrics
              </p>
            </div>
            <div className={`px-6 py-3 rounded-2xl text-lg font-bold ${
              dark ? 'bg-[#32C9B5]/10 text-[#32C9B5] border border-[#32C9B5]/30' : 'bg-[#32C9B5]/10 text-[#32C9B5] border border-[#32C9B5]/20'
            }`}>
              {filteredTeamData.length} Teams
            </div>
          </div>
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
                    <span>Team Lead</span>
                  </div>
                </th>
                <th className="p-6 text-left">Line</th>
                <th className="p-6 text-left">Team ID</th>
                <th className="p-6 text-left">Centre</th>
                <th className="p-6 text-left">Violation Reasons</th>
                <th className="p-6 text-center">Performance</th>
                <th className="p-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeamData.map((team, index) => (
                <tr key={team.id} className={`border-t transition-all duration-300 hover:${
                  dark ? 'bg-[#5BAEA6]/8' : 'bg-[#5BAEA6]/5'
                } ${
                  dark ? 'border-[#32C9B5]/20' : 'border-[#32C9B5]/20'
                }`}>
                  <td className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold text-white shadow-lg ${
                        index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                        index === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
                        index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                        'bg-gradient-to-br from-[#32C9B5] to-[#2ba393]'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex flex-col">
                        {editingTeam === team.id ? (
                          <input
                            type="text"
                            defaultValue={team.teamLead}
                            onChange={(e) => {
                              setTeamData(prev => prev.map(t => 
                                t.id === team.id ? { ...t, teamLead: e.target.value } : t
                              ))
                            }}
                            className={`w-full px-3 py-2 rounded-xl text-lg font-bold transition-all duration-300 ${
                              dark 
                                ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                                : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                            }`}
                          />
                        ) : (
                          <span className={`text-lg font-bold ${dark ? 'text-white' : 'text-[#111113]'}`}>
                            {team.teamLead}
                          </span>
                        )}
                        <span className={`text-sm ${dark ? 'text-[#32C9B5]/70' : 'text-[#111113]/60'}`}>
                          Team Leader
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    {editingTeam === team.id ? (
                      <input
                        type="text"
                        defaultValue={team.line}
                        onChange={(e) => {
                          setTeamData(prev => prev.map(t => 
                            t.id === team.id ? { ...t, line: e.target.value } : t
                          ))
                        }}
                        className={`w-full px-3 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                          dark 
                            ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                            : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                        }`}
                      />
                    ) : (
                      <div className={`inline-flex items-center px-4 py-2 rounded-2xl text-sm font-bold border ${
                        dark ? 'bg-[#32C9B5]/20 text-[#32C9B5] border-[#32C9B5]/30' : 'bg-[#32C9B5]/10 text-[#32C9B5] border-[#32C9B5]/20'
                      }`}>
                        <FiTarget className="w-4 h-4 mr-2" />
                        {team.line}
                      </div>
                    )}
                  </td>
                  <td className="p-6">
                    {editingTeam === team.id ? (
                      <input
                        type="text"
                        defaultValue={team.id}
                        onChange={(e) => {
                          setTeamData(prev => prev.map(t => 
                            t.id === team.id ? { ...t, id: e.target.value } : t
                          ))
                        }}
                        className={`w-full px-3 py-2 rounded-xl font-mono text-sm font-bold transition-all duration-300 ${
                          dark 
                            ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                            : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                        }`}
                      />
                    ) : (
                      <div className={`px-3 py-2 rounded-xl font-mono text-sm font-bold ${
                        dark ? 'bg-[#1a1a2e]/60 text-[#32C9B5]' : 'bg-gray-100 text-[#111113]'
                      }`}>
                        {team.id}
                      </div>
                    )}
                  </td>
                  <td className="p-6">
                    {editingTeam === team.id ? (
                      <input
                        type="text"
                        defaultValue={team.centre}
                        onChange={(e) => {
                          setTeamData(prev => prev.map(t => 
                            t.id === team.id ? { ...t, centre: e.target.value } : t
                          ))
                        }}
                        className={`w-full px-3 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                          dark 
                            ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                            : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                        }`}
                      />
                    ) : (
                      <div className={`flex items-center px-3 py-2 rounded-xl text-sm font-bold ${
                        dark ? 'bg-[#1a1a2e]/60 text-[#32C9B5]' : 'bg-gray-100 text-[#111113]'
                      }`}>
                        <FiActivity className="w-3 h-3 mr-2" />
                        {team.centre}
                      </div>
                    )}
                  </td>
                  <td className="p-6">
                    <div className="space-y-2 w-64">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>
                          Violations ({team.totalViolations})
                        </span>
                        <button
                          onClick={() => handleAddViolationReason(team.id)}
                          className={`px-2 py-1 rounded-lg text-xs font-semibold transition-all duration-300 hover:scale-110 ${
                            dark ? 'bg-[#32C9B5]/20 text-[#32C9B5] hover:bg-[#5BAEA6]/30' : 'bg-[#32C9B5]/10 text-[#32C9B5] hover:bg-[#5BAEA6]/20'
                          }`}
                          title="Add New Violation Reason"
                        >
                          <FiPlus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="space-y-1 max-h-24 overflow-y-auto">
                        {expandedViolations[team.id] ? (
                          // Expanded view showing all violations with counts
                          Object.entries(team.violations).map(([reason, count]) => (
                            <div key={reason} className={`py-1 px-2 rounded-lg border transition-all duration-300 ${
                              dark ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/20' : 'bg-gray-50 border-gray-200'
                            }`}>
                              <div className="py-1">
                                {editingId === team.id && editField === `violation_${reason}` ? (
                                  <input
                                    type="text"
                                    value={editValue}
                                    onChange={(e) => setEditValue(e.target.value)}
                                    onBlur={() => {
                                      handleEditViolationReason(team.id, reason, editValue)
                                      setEditingId(null)
                                      setEditField('')
                                      setEditValue('')
                                    }}
                                    onKeyPress={(e) => {
                                      if (e.key === 'Enter') {
                                        handleEditViolationReason(team.id, reason, editValue)
                                        setEditingId(null)
                                        setEditField('')
                                        setEditValue('')
                                      }
                                    }}
                                    className={`w-full px-2 py-1 rounded text-xs font-bold transition-all duration-300 ${
                                      dark 
                                        ? 'bg-[#111113] border border-[#32C9B5]/30 text-white focus:border-[#32C9B5]' 
                                        : 'bg-white border border-gray-300 text-black focus:border-[#32C9B5]'
                                    }`}
                                    autoFocus
                                  />
                                ) : (
                                  <span 
                                    className={`text-xs font-bold cursor-pointer ${dark ? 'text-white' : 'text-black'} hover:${dark ? 'text-[#32C9B5]' : 'text-[#32C9B5]'}`}
                                    onClick={() => handleEdit(team.id, `violation_${reason}`, reason)}
                                    title="Click to edit reason"
                                  >
                                    {reason}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))
                        ) : (
                          // Collapsed view showing all violations as text only
                          Object.entries(team.violations).map(([reason, count]) => (
                            <div key={reason} className={`py-1 px-2 rounded-lg border transition-all duration-300 ${
                              dark ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/20' : 'bg-gray-50 border-gray-200'
                            }`}>
                              <div className="py-1">
                                <span 
                                  className={`text-xs font-bold ${dark ? 'text-white' : 'text-black'}`}
                                  title={reason}
                                >
                                  {reason}
                                </span>
                              </div>
                            </div>
                          ))
                        )}
                        {Object.keys(team.violations).length === 0 && (
                          <div className={`text-center py-2 text-xs italic ${dark ? 'text-[#32C9B5]/50' : 'text-[#111113]/50'}`}>
                            ✓ No violations
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center justify-center">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div 
                              className={`h-4 rounded-full transition-all duration-700 ${
                                team.performanceScore >= 90
                                  ? 'bg-gradient-to-r from-green-500 to-green-600'
                                  : team.performanceScore >= 80
                                  ? 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393]'
                                  : team.performanceScore >= 70
                                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                                  : 'bg-gradient-to-r from-red-500 to-red-600'
                              }`}
                              style={{ width: `${team.performanceScore}%` }}
                            />
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          {editingTeam === team.id ? (
                            <input
                              type="number"
                              defaultValue={team.performanceScore}
                              onChange={(e) => {
                                setTeamData(prev => prev.map(t => 
                                  t.id === team.id ? { ...t, performanceScore: parseInt(e.target.value) || 0 } : t
                                ))
                              }}
                              className={`w-16 px-2 py-1 rounded-lg text-sm font-bold text-center transition-all duration-300 ${
                                dark 
                                  ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                                  : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                              }`}
                              min="0"
                              max="100"
                            />
                          ) : (
                            <span className={`text-xl font-black ${getPerformanceColor(team.performanceScore)}`}>
                              {team.performanceScore}%
                            </span>
                          )}
                          <span className={`text-xs font-semibold ${dark ? 'text-[#32C9B5]/60' : 'text-[#111113]/60'}`}>
                            {team.performanceScore >= 90 ? 'Excellent' :
                             team.performanceScore >= 80 ? 'Good' :
                             team.performanceScore >= 70 ? 'Average' : 'Poor'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center justify-center space-x-2">
                      {editingTeam === team.id ? (
                        <>
                          <button
                            onClick={handleSaveTeam}
                            className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                              dark 
                                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-400 hover:to-green-500 shadow-lg shadow-green-500/20' 
                                : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-400 hover:to-green-500 shadow-lg shadow-green-500/20'
                            }`}
                            title="Save All Changes"
                          >
                            <FiSave className="h-4 w-4" />
                          </button>
                          <button
                            onClick={handleCancelTeam}
                            className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                              dark 
                                ? 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-400 hover:to-red-500 shadow-lg shadow-red-500/20' 
                                : 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-400 hover:to-red-500 shadow-lg shadow-red-500/20'
                            }`}
                            title="Cancel Changes"
                          >
                            <FiX className="h-4 w-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEditTeam(team.id)}
                            className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                              dark 
                                ? 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] text-white hover:from-[#2ba393] hover:to-[#32C9B5] shadow-lg shadow-[#32C9B5]/20' 
                                : 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] text-white hover:from-[#2ba393] hover:to-[#32C9B5] shadow-lg shadow-[#32C9B5]/20'
                            }`}
                            title="Edit Team"
                          >
                            <FiEdit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteTeam(team.id)}
                            className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                              dark 
                                ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 text-red-400 border border-red-500/30 hover:bg-gradient-to-r hover:from-red-500/30 hover:to-red-600/30' 
                                : 'bg-gradient-to-r from-red-100 to-red-200 text-red-600 border border-red-300 hover:bg-gradient-to-r hover:from-red-200 hover:to-red-300'
                            }`}
                            title="Delete Team"
                          >
                            <FiX className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default StatsByTeam
