import React, { useState, useEffect } from 'react'
import { FiTrendingUp, FiBarChart2, FiActivity, FiTarget, FiFilter, FiEdit2, FiSave, FiX, FiPlus, FiUser, FiUsers, FiPhone, FiMail, FiCalendar, FiDownload } from 'react-icons/fi'

const StatsByAgent = ({ dataRows, dark }) => {
  const [selectedAgent, setSelectedAgent] = useState('all')
  const [selectedLine, setSelectedLine] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [editField, setEditField] = useState('')
  const [editValue, setEditValue] = useState('')
  const [editingAgent, setEditingAgent] = useState(null)
  
  // Sample agent data with editable fields
  const [agentData, setAgentData] = useState([
    {
      id: 'AG001',
      agentName: 'Alex Thompson',
      line: 'D3',
      centre: 'Mars 0.2',
      teamLead: 'Sarah Johnson',
      email: 'alex.thompson@marsbpo.com',
      phone: '+1-555-0101',
      joinDate: '2023-01-15',
      violations: {
        'Incomplete documentation': 2,
        'Missing Medicare information': 1,
        'Customer service complaints': 0,
        'Retirement account issues': 1,
        'Language barrier concerns': 1,
        'POA/DM documentation errors': 0
      },
      totalViolations: 5,
      performanceScore: 88,
      status: 'Active'
    },
    {
      id: 'AG002',
      agentName: 'Maria Garcia',
      line: 'D6',
      centre: 'Silk',
      teamLead: 'Michael Chen',
      email: 'maria.garcia@marsbpo.com',
      phone: '+1-555-0102',
      joinDate: '2023-02-20',
      violations: {
        'Incomplete documentation': 1,
        'Missing Medicare information': 0,
        'Customer service complaints': 2,
        'Retirement account issues': 0,
        'Language barrier concerns': 0,
        'POA/DM documentation errors': 1
      },
      totalViolations: 4,
      performanceScore: 91,
      status: 'Active'
    },
    {
      id: 'AG003',
      agentName: 'James Wilson',
      line: 'D9',
      centre: 'Arena',
      teamLead: 'Emily Rodriguez',
      email: 'james.wilson@marsbpo.com',
      phone: '+1-555-0103',
      joinDate: '2023-03-10',
      violations: {
        'Incomplete documentation': 0,
        'Missing Medicare information': 1,
        'Customer service complaints': 1,
        'Retirement account issues': 1,
        'Language barrier concerns': 0,
        'POA/DM documentation errors': 0
      },
      totalViolations: 3,
      performanceScore: 94,
      status: 'Active'
    },
    {
      id: 'AG004',
      agentName: 'Sophie Chen',
      line: 'D3',
      centre: 'Axxon',
      teamLead: 'David Kim',
      email: 'sophie.chen@marsbpo.com',
      phone: '+1-555-0104',
      joinDate: '2023-04-05',
      violations: {
        'Incomplete documentation': 3,
        'Missing Medicare information': 2,
        'Customer service complaints': 1,
        'Retirement account issues': 0,
        'Language barrier concerns': 1,
        'POA/DM documentation errors': 2
      },
      totalViolations: 9,
      performanceScore: 76,
      status: 'Active'
    },
    {
      id: 'AG005',
      agentName: 'Robert Martinez',
      line: 'D6',
      centre: 'Easylead',
      teamLead: 'Jessica Martinez',
      email: 'robert.martinez@marsbpo.com',
      phone: '+1-555-0105',
      joinDate: '2023-05-12',
      violations: {
        'Incomplete documentation': 0,
        'Missing Medicare information': 0,
        'Customer service complaints': 0,
        'Retirement account issues': 0,
        'Language barrier concerns': 1,
        'POA/DM documentation errors': 0
      },
      totalViolations: 1,
      performanceScore: 98,
      status: 'Active'
    },
    {
      id: 'AG006',
      agentName: 'Lisa Anderson',
      line: 'D9',
      centre: 'Saddar',
      teamLead: 'Robert Taylor',
      email: 'lisa.anderson@marsbpo.com',
      phone: '+1-555-0106',
      joinDate: '2023-06-18',
      violations: {
        'Incomplete documentation': 4,
        'Missing Medicare information': 3,
        'Customer service complaints': 2,
        'Retirement account issues': 2,
        'Language barrier concerns': 1,
        'POA/DM documentation errors': 3
      },
      totalViolations: 15,
      performanceScore: 62,
      status: 'Active'
    }
  ])

  // Get unique agents and lines for filters
  const agentNames = [...new Set(agentData.map(agent => agent.agentName))]
  const lines = [...new Set(agentData.map(agent => agent.line))]

  // Filter data based on selections
  const filteredAgentData = agentData.filter(agent => {
    const agentMatch = selectedAgent === 'all' || agent.agentName === selectedAgent
    const lineMatch = selectedLine === 'all' || agent.line === selectedLine
    return agentMatch && lineMatch
  })

  // Calculate totals
  const totalStats = {
    totalAgents: filteredAgentData.length,
    totalViolations: filteredAgentData.reduce((sum, agent) => sum + agent.totalViolations, 0),
    averagePerformance: filteredAgentData.length > 0 
      ? (filteredAgentData.reduce((sum, agent) => sum + agent.performanceScore, 0) / filteredAgentData.length).toFixed(1)
      : 0
  }

  // Edit functions
  const handleEdit = (id, field, currentValue) => {
    setEditingId(id)
    setEditField(field)
    setEditValue(currentValue)
  }

  const handleSave = () => {
    if (editingId && editField) {
      setAgentData(prev => prev.map(agent => {
        if (agent.id === editingId) {
          if (editField === 'agentName') {
            return { ...agent, agentName: editValue }
          } else if (editField === 'line') {
            return { ...agent, line: editValue }
          } else if (editField === 'centre') {
            return { ...agent, centre: editValue }
          } else if (editField === 'email') {
            return { ...agent, email: editValue }
          } else if (editField === 'phone') {
            return { ...agent, phone: editValue }
          } else if (editField === 'teamLead') {
            return { ...agent, teamLead: editValue }
          } else if (editField === 'performanceScore') {
            return { ...agent, performanceScore: parseInt(editValue) || 0 }
          } else if (editField.startsWith('violation_')) {
            const violationType = editField.replace('violation_', '')
            return {
              ...agent,
              violations: {
                ...agent.violations,
                [violationType]: parseInt(editValue) || 0
              }
            }
          }
        }
        return agent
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

  const handleAddAgent = () => {
    const newId = `AG${String(agentData.length + 1).padStart(3, '0')}`
    const newAgent = {
      id: newId,
      agentName: 'New Agent',
      line: 'D3',
      centre: 'Mars 0.2',
      teamLead: 'Sarah Johnson',
      email: `new.agent@marsbpo.com`,
      phone: '+1-555-0000',
      joinDate: new Date().toISOString().split('T')[0],
      violations: {
        'Incomplete documentation': 0,
        'Missing Medicare information': 0,
        'Customer service complaints': 0,
        'Retirement account issues': 0,
        'Language barrier concerns': 0,
        'POA/DM documentation errors': 0
      },
      totalViolations: 0,
      performanceScore: 100,
      status: 'Active'
    }
    setAgentData(prev => [...prev, newAgent])
  }

  const handleDeleteAgent = (id) => {
    setAgentData(prev => prev.filter(agent => agent.id !== id))
  }

  const handleEditAgent = (agentId) => {
    setEditingAgent(agentId)
  }

  const handleSaveAgent = () => {
    setEditingAgent(null)
    setEditingId(null)
    setEditField('')
    setEditValue('')
  }

  const handleCancelAgent = () => {
    setEditingAgent(null)
    setEditingId(null)
    setEditField('')
    setEditValue('')
  }

  const handleAddViolationReason = (agentId) => {
    setAgentData(prev => prev.map(agent => {
      if (agent.id === agentId) {
        // Generate a unique violation reason name
        let counter = 1
        let newReasonName = 'New violation reason'
        while (agent.violations.hasOwnProperty(newReasonName)) {
          newReasonName = `New violation reason ${counter}`
          counter++
        }
        
        const newViolations = { ...agent.violations, [newReasonName]: 0 }
        const newTotal = Object.values(newViolations).reduce((sum, count) => sum + count, 0)
        return { ...agent, violations: newViolations, totalViolations: newTotal }
      }
      return agent
    }))
  }

  const handleEditViolationReason = (agentId, oldReason, newReason) => {
    setAgentData(prev => prev.map(agent => {
      if (agent.id === agentId) {
        const newViolations = { ...agent.violations }
        const count = newViolations[oldReason]
        delete newViolations[oldReason]
        newViolations[newReason] = count
        return { ...agent, violations: newViolations }
      }
      return agent
    }))
  }

  const handleDownloadReport = () => {
    // Create a canvas element
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    // Set canvas size for professional layout
    canvas.width = 1400
    canvas.height = Math.max(800, filteredAgentData.length * 140 + 300)
    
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
    logoImg.src = '/src/assets/mars logo.png'
    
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
    
    // Draw Mars logo if loaded, otherwise fallback
    if (logoImg.complete && logoImg.naturalWidth > 0) {
      // Draw the actual Mars logo
      ctx.drawImage(logoImg, 45, 20, 80, 80)
    } else {
      // Fallback Mars logo design
      ctx.fillStyle = '#ffffff'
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
    
    // Main title
    ctx.textAlign = 'left'
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 36px Arial'
    ctx.fillText('AGENT PERFORMANCE REPORT', 160, 35)
    
    // Subtitle and date
    ctx.font = '18px Arial'
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
    ctx.fillText('Comprehensive Agent Analysis & Metrics', 160, 75)
    
    // Date and stats in top right
    ctx.textAlign = 'right'
    ctx.font = 'bold 16px Arial'
    ctx.fillText(`Generated: ${new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })}`, canvas.width - 50, 40)
    ctx.font = '14px Arial'
    ctx.fillText(`Total Agents: ${filteredAgentData.length}`, canvas.width - 50, 65)
    ctx.fillText(`Avg Performance: ${Math.round(filteredAgentData.reduce((sum, agent) => sum + agent.performanceScore, 0) / filteredAgentData.length)}%`, canvas.width - 50, 85)
    
    // Table headers with professional styling
    const headers = ['Agent Name', 'Line', 'Centre', 'Violation Reasons', 'Team Lead', 'Performance']
    const columnWidths = [180, 100, 140, 480, 180, 180]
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
    
    filteredAgentData.forEach((agent, index) => {
      xPos = 50
      const violationCount = Object.keys(agent.violations).length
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
      
      // Agent Name - centered
      ctx.font = 'bold 16px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('👤', xPos + columnWidths[0] / 2 - 50, yPos + 20)
      ctx.fillText(agent.agentName, xPos + columnWidths[0] / 2, yPos + 45)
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
      ctx.fillText(agent.line, badgeX + badgeWidth / 2, badgeY + badgeHeight / 2 + 5)
      
      // Underline content - professional line under badge
      ctx.strokeStyle = '#2FC2AF'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(badgeX + 10, badgeY + badgeHeight + 8)
      ctx.lineTo(badgeX + badgeWidth - 10, badgeY + badgeHeight + 8)
      ctx.stroke()
      
      xPos += columnWidths[1]
      
      // Centre with professional oval badge styling - centered
      ctx.font = 'bold 12px Arial'
      const centreBadgeWidth = 120
      const centreBadgeHeight = 35
      const centreBadgeX = xPos + (columnWidths[2] - centreBadgeWidth) / 2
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
      
      // Location icon and centre text - black and bold
      ctx.fillStyle = '#000000'
      ctx.textAlign = 'center'
      ctx.font = 'bold 14px Arial'
      ctx.fillText('📍', centreBadgeX + centreBadgeWidth / 2 - 30, centreBadgeY + centreBadgeHeight / 2 + 2)
      ctx.font = 'bold 12px Arial'
      ctx.fillText(agent.centre, centreBadgeX + centreBadgeWidth / 2 + 10, centreBadgeY + centreBadgeHeight / 2 + 5)
      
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
      
      xPos += columnWidths[2]
      
      // Violation Reasons with perfect alignment
      let violationY = yPos + 25
      ctx.font = 'bold 12px Arial'
      
      // Calculate center alignment for violations
      const violationColumnCenter = xPos + columnWidths[3] / 2
      const maxViolationWidth = columnWidths[3] - 60
      
      if (Object.keys(agent.violations).length > 0) {
        Object.entries(agent.violations).forEach(([reason, count], vIndex) => {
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
      
      xPos += columnWidths[3]
      
      // Team Lead - centered
      ctx.fillStyle = dark ? '#ffffff' : '#1e293b'
      ctx.font = 'bold 14px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('👥', xPos + columnWidths[4] / 2 - 30, yPos + 25)
      ctx.fillText(agent.teamLead, xPos + columnWidths[4] / 2, yPos + 45)
      xPos += columnWidths[4]
      
      // Performance with enhanced visualization - centered
      const perfColumnCenter = xPos + columnWidths[5] / 2
      const perfY = yPos + 20
      
      // Performance percentage - centered
      ctx.font = 'bold 18px Arial'
      ctx.fillStyle = agent.performanceScore >= 90 ? '#10b981' : 
                     agent.performanceScore >= 80 ? '#32C9B5' :
                     agent.performanceScore >= 70 ? '#f59e0b' : '#ef4444'
      ctx.textAlign = 'center'
      ctx.fillText(`${agent.performanceScore}%`, perfColumnCenter, perfY)
      
      // Performance bar background - centered
      const barWidth = 120
      const barHeight = 12
      const barX = perfColumnCenter - barWidth / 2
      ctx.fillStyle = dark ? '#374151' : '#e5e7eb'
      ctx.fillRect(barX, perfY + 25, barWidth, barHeight)
      
      // Performance bar fill with gradient
      const fillWidth = (agent.performanceScore / 100) * barWidth
      const perfGradient = ctx.createLinearGradient(barX, perfY + 25, barX + fillWidth, perfY + 25)
      
      if (agent.performanceScore >= 90) {
        perfGradient.addColorStop(0, '#10b981')
        perfGradient.addColorStop(1, '#059669')
      } else if (agent.performanceScore >= 80) {
        perfGradient.addColorStop(0, '#32C9B5')
        perfGradient.addColorStop(1, '#2ba393')
      } else if (agent.performanceScore >= 70) {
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
      const status = agent.performanceScore >= 90 ? 'Excellent' :
                    agent.performanceScore >= 80 ? 'Good' :
                    agent.performanceScore >= 70 ? 'Average' : 'Needs Improvement'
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
      a.download = `mars-agent-performance-report-${new Date().toISOString().split('T')[0]}.png`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }, 'image/png', 1.0)
    
    } // Close drawReport function
    
    // Try to load logo, but also call drawReport directly as fallback
    setTimeout(() => drawReport(), 100)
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
    if (count >= 10) return { color: 'red', label: 'Critical' }
    if (count >= 5) return { color: 'orange', label: 'Warning' }
    if (count > 0) return { color: 'blue', label: 'Normal' }
    return { color: 'green', label: 'Excellent' }
  }

  return (
    <div className="min-h-screen transition-all duration-500">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={`text-3xl font-bold mb-2 ${
            dark ? 'text-[#32C9B5]' : 'text-[#111113]'
          }`}>
            Stats by Agent
          </h1>
          <p className={`text-lg ${
            dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'
          }`}>
            Individual agent performance and violation tracking
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Agent Filter */}
          <div className="relative">
            <select
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              className={`appearance-none pl-10 pr-8 py-3 rounded-xl border font-medium transition-all duration-300 ${
                dark 
                  ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' 
                  : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
              }`}
            >
              <option value="all">All Agents</option>
              {agentNames.map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
            <FiUser className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${
              dark ? 'text-[#32C9B5]' : 'text-[#111113]'
            }`} />
          </div>
          
          {/* Line Filter */}
          <div className="relative">
            <select
              value={selectedLine}
              onChange={(e) => setSelectedLine(e.target.value)}
              className={`appearance-none pl-10 pr-8 py-3 rounded-xl border font-medium transition-all duration-300 ${
                dark 
                  ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' 
                  : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
              }`}
            >
              <option value="all">All Lines</option>
              {lines.map(line => (
                <option key={line} value={line}>{line}</option>
              ))}
            </select>
            <FiTarget className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${
              dark ? 'text-[#32C9B5]' : 'text-[#111113]'
            }`} />
          </div>
          
          {/* Download Report Button */}
          <button
            onClick={handleDownloadReport}
            className={`flex items-center px-6 py-4 rounded-2xl border-2 font-semibold transition-all duration-300 shadow-lg hover:scale-105 ${
              dark
                ? 'bg-gradient-to-r from-purple-600 to-purple-700 border-purple-600 text-white hover:from-purple-500 hover:to-purple-600 shadow-purple-600/20'
                : 'bg-gradient-to-r from-purple-600 to-purple-700 border-purple-600 text-white hover:from-purple-500 hover:to-purple-600 shadow-purple-600/20'
            }`}
            title="Download Agent Performance Report"
          >
            <FiDownload className="w-5 h-5 mr-2" />
            Download Report
          </button>

          {/* Add Agent Button */}
          <button
            onClick={handleAddAgent}
            className={`px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-500 transform hover:scale-105 hover:shadow-xl ${
              dark 
                ? 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] text-white hover:from-[#5ee7d4] hover:to-[#32C9B5] shadow-2xl shadow-[#32C9B5]/30' 
                : 'bg-gradient-to-r from-[#32C9B5] to-[#26a896] text-white hover:from-[#26a896] hover:to-[#1f8a7a] shadow-2xl shadow-[#32C9B5]/30'
            }`}
          >
            <span className="flex items-center space-x-2">
              <FiPlus className="h-4 w-4" />
              <span>Add Agent</span>
            </span>
          </button>
        </div>
      </div>

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-xl ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Total Agents</p>
              <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
                dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
              } bg-clip-text text-transparent`}>
                {totalStats.totalAgents}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
              dark ? 'from-[#32C9B5]/20 to-[#2ba393]/10' : 'from-[#32C9B5]/15 to-[#26a896]/10'
            } flex items-center justify-center`}>
              <FiUsers className={`h-6 w-6 ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-xl ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Total Violations</p>
              <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
                dark ? 'from-[#f59e0b] to-[#fbbf24]' : 'from-[#d97706] to-[#f59e0b]'
              } bg-clip-text text-transparent`}>
                {totalStats.totalViolations}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
              dark ? 'from-[#f59e0b]/20 to-[#d97706]/10' : 'from-[#d97706]/15 to-[#f59e0b]/10'
            } flex items-center justify-center`}>
              <FiActivity className={`h-6 w-6 ${dark ? 'text-[#f59e0b]' : 'text-[#d97706]'}`} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-xl ${
          dark ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30' : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-semibold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>Avg Performance</p>
              <p className={`text-3xl font-black mt-2 bg-gradient-to-r ${
                dark ? 'from-[#10b981] to-[#34d399]' : 'from-[#059669] to-[#10b981]'
              } bg-clip-text text-transparent`}>
                {totalStats.averagePerformance}%
              </p>
            </div>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
              dark ? 'from-[#10b981]/20 to-[#059669]/10' : 'from-[#059669]/15 to-[#10b981]/10'
            } flex items-center justify-center`}>
              <FiTrendingUp className={`h-6 w-6 ${dark ? 'text-[#10b981]' : 'text-[#059669]'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Agent Reports Table */}
      <div className={`rounded-3xl backdrop-blur-xl border transition-all duration-500 shadow-2xl ${
        dark 
          ? 'bg-[#1a1a2e]/40 border-[#32C9B5]/30 shadow-[#32C9B5]/10' 
          : 'bg-white/95 border-[#32C9B5]/20 shadow-[#32C9B5]/15'
      }`}>
        <div className={`p-6 border-b transition-all duration-500 ${
          dark ? 'border-[#32C9B5]/30' : 'border-[#32C9B5]/20'
        }`}>
          <h2 className={`text-2xl font-bold bg-gradient-to-r ${
            dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
          } bg-clip-text text-transparent`}>
            Agent Performance Reports
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`text-sm font-semibold uppercase tracking-wider ${
                dark ? 'text-[#32C9B5]' : 'text-[#111113]'
              }`}>
                <th className="p-4 text-left">Agent Name</th>
                <th className="p-4 text-left">Line</th>
                <th className="p-4 text-left">Centre</th>
                <th className="p-4 text-left">Violation Reasons</th>
                <th className="p-4 text-left">Team Lead</th>
                <th className="p-4 text-center">Performance</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAgentData.map((agent, index) => (
                <tr key={agent.id} className={`border-t transition-all duration-300 hover:opacity-80 ${
                  dark ? 'border-[#32C9B5]/20' : 'border-[#32C9B5]/20'
                }`}>
                  <td className="p-4">
                    {editingAgent === agent.id ? (
                      <input
                        type="text"
                        defaultValue={agent.agentName}
                        onChange={(e) => {
                          setAgentData(prev => prev.map(a => 
                            a.id === agent.id ? { ...a, agentName: e.target.value } : a
                          ))
                        }}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          dark 
                            ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                            : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                        }`}
                      />
                    ) : (
                      <span className={`font-semibold ${dark ? 'text-white' : 'text-[#111113]'}`}>
                        {agent.agentName}
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    {editingAgent === agent.id ? (
                      <select
                        defaultValue={agent.line}
                        onChange={(e) => {
                          setAgentData(prev => prev.map(a => 
                            a.id === agent.id ? { ...a, line: e.target.value } : a
                          ))
                        }}
                        className={`px-2 py-1 rounded-lg text-sm font-medium transition-all duration-300 ${
                          dark 
                            ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                            : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                        }`}
                      >
                        <option value="D3">D3</option>
                        <option value="D6">D6</option>
                        <option value="D9">D9</option>
                      </select>
                    ) : (
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        dark ? 'bg-[#32C9B5]/20 text-[#32C9B5]' : 'bg-[#32C9B5]/10 text-[#32C9B5]'
                      }`}>
                        {agent.line}
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    {editingAgent === agent.id ? (
                      <input
                        type="text"
                        defaultValue={agent.centre}
                        onChange={(e) => {
                          setAgentData(prev => prev.map(a => 
                            a.id === agent.id ? { ...a, centre: e.target.value } : a
                          ))
                        }}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          dark 
                            ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                            : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                        }`}
                      />
                    ) : (
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        dark ? 'bg-[#32C9B5]/20 text-[#32C9B5]' : 'bg-[#32C9B5]/10 text-[#32C9B5]'
                      }`}>
                        {agent.centre}
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="space-y-2 max-w-xs">
                      {editingAgent === agent.id && (
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-xs font-bold ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>
                            Manage Violations
                          </span>
                          <button
                            onClick={() => handleAddViolationReason(agent.id)}
                            className={`px-2 py-1 rounded text-xs font-semibold transition-all duration-300 hover:scale-110 ${
                              dark ? 'bg-[#32C9B5]/20 text-[#32C9B5] hover:bg-[#5BAEA6]/30' : 'bg-[#32C9B5]/10 text-[#32C9B5] hover:bg-[#5BAEA6]/20'
                            }`}
                            title="Add New Violation Reason"
                          >
                            <FiPlus className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                      {Object.entries(agent.violations).map(([reason, count]) => (
                        <div key={reason} className="mb-1">
                          {editingAgent === agent.id && editingId === agent.id && editField === `violation_${reason}` ? (
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onBlur={() => {
                                handleEditViolationReason(agent.id, reason, editValue)
                                setEditingId(null)
                                setEditField('')
                                setEditValue('')
                              }}
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  handleEditViolationReason(agent.id, reason, editValue)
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
                              className={`text-xs font-bold cursor-pointer ${dark ? 'text-white' : 'text-black'} ${editingAgent === agent.id ? 'hover:text-[#32C9B5]' : ''}`}
                              onClick={() => {
                                if (editingAgent === agent.id) {
                                  handleEdit(agent.id, `violation_${reason}`, reason)
                                }
                              }}
                              title={editingAgent === agent.id ? "Click to edit violation reason" : ""}
                            >
                              {reason}
                            </span>
                          )}
                        </div>
                      ))}
                      {Object.keys(agent.violations).length === 0 && (
                        <div className="text-center">
                          <span className={`text-xs italic ${dark ? 'text-[#32C9B5]/50' : 'text-[#111113]/50'}`}>
                            No violations
                          </span>
                          {editingAgent === agent.id && (
                            <button
                              onClick={() => handleAddViolationReason(agent.id)}
                              className={`block mt-2 mx-auto px-3 py-1 rounded text-xs font-semibold transition-all duration-300 hover:scale-110 ${
                                dark ? 'bg-[#32C9B5]/20 text-[#32C9B5] hover:bg-[#5BAEA6]/30' : 'bg-[#32C9B5]/10 text-[#32C9B5] hover:bg-[#5BAEA6]/20'
                              }`}
                              title="Add Violation Reason"
                            >
                              <FiPlus className="w-3 h-3 mr-1" />
                              Add
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    {editingAgent === agent.id ? (
                      <input
                        type="text"
                        defaultValue={agent.teamLead}
                        onChange={(e) => {
                          setAgentData(prev => prev.map(a => 
                            a.id === agent.id ? { ...a, teamLead: e.target.value } : a
                          ))
                        }}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          dark 
                            ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                            : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                        }`}
                      />
                    ) : (
                      <div className="flex items-center space-x-2">
                        <FiUser className={`h-4 w-4 ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`} />
                        <span className={`font-medium ${dark ? 'text-white' : 'text-[#111113]'}`}>
                          {agent.teamLead}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                          <div 
                            className={`h-2 rounded-full transition-all duration-700 ${
                              agent.performanceScore >= 90
                                ? 'bg-gradient-to-r from-green-500 to-green-600'
                                : agent.performanceScore >= 80
                                ? 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393]'
                                : agent.performanceScore >= 70
                                ? 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                                : 'bg-gradient-to-r from-red-500 to-red-600'
                            }`}
                            style={{ width: `${agent.performanceScore}%` }}
                          />
                        </div>
                        {editingAgent === agent.id ? (
                          <input
                            type="number"
                            defaultValue={agent.performanceScore}
                            onChange={(e) => {
                              setAgentData(prev => prev.map(a => 
                                a.id === agent.id ? { ...a, performanceScore: parseInt(e.target.value) || 0 } : a
                              ))
                            }}
                            className={`w-16 px-2 py-1 rounded text-sm font-bold text-center transition-all duration-300 ${
                              dark 
                                ? 'bg-[#111113] border border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5]' 
                                : 'bg-white border border-gray-300 text-[#111113] focus:border-[#32C9B5]'
                            }`}
                            min="0"
                            max="100"
                          />
                        ) : (
                          <span className={`text-sm font-bold ${getPerformanceColor(agent.performanceScore)}`}>
                            {agent.performanceScore}%
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center space-x-3">
                      {editingAgent === agent.id ? (
                        <>
                          <button
                            onClick={handleSaveAgent}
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
                            onClick={handleCancelAgent}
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
                            onClick={() => handleEditAgent(agent.id)}
                            className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                              dark 
                                ? 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] text-white hover:from-[#2ba393] hover:to-[#32C9B5] shadow-lg shadow-[#32C9B5]/20' 
                                : 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] text-white hover:from-[#2ba393] hover:to-[#32C9B5] shadow-lg shadow-[#32C9B5]/20'
                            }`}
                            title="Edit Agent"
                          >
                            <FiEdit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteAgent(agent.id)}
                            className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                              dark 
                                ? 'bg-gradient-to-r from-red-500/20 to-red-600/20 text-red-400 border border-red-500/30 hover:bg-gradient-to-r hover:from-red-500/30 hover:to-red-600/30' 
                                : 'bg-gradient-to-r from-red-100 to-red-200 text-red-600 border border-red-300 hover:bg-gradient-to-r hover:from-red-200 hover:to-red-300'
                            }`}
                            title="Delete Agent"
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

export default StatsByAgent
