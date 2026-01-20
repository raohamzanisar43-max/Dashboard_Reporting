import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { Bar, Pie } from 'react-chartjs-2'
import { Chart, BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend } from 'chart.js'
import MarsLogo from './assets/mars logo.png'
import { toPng } from 'html-to-image'
import { FiRefreshCcw, FiPlusCircle, FiRotateCcw, FiDownload, FiSun, FiMoon, FiBarChart, FiTrendingUp, FiTrash2, FiSave, FiDatabase, FiClock, FiAlertTriangle } from 'react-icons/fi'
import AnalyticsReview from './Analytics'
import Sidebar from './Sidebar'
import StatsByCentre from './StatsByCentre'
import StatsByTeam from './StatsByTeam'
import StatsByAgent from './StatsByAgent'
import Performance from './Performance'
import { createReport, getReports } from './services/api'

const chartBackgroundPlugin = {
  id: 'chartBackground',
  beforeDraw: (chart, _args, options) => {
    if (!options?.color) return
    const { ctx, chartArea } = chart
    if (!chartArea) return
    ctx.save()
    ctx.fillStyle = options.color
    ctx.fillRect(chartArea.left, chartArea.top, chartArea.width, chartArea.height)
    ctx.restore()
  }
}

Chart.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend, chartBackgroundPlugin)

const initialData = [
  { center: 'Mars 0.2', medicare:0, notMedicare:0, frustrated:0, retirement:0, urdu:0, poa:0 },
  { center: 'Silk', medicare:0, notMedicare:0, frustrated:0, retirement:0, urdu:0, poa:0 },
  { center: 'Arena', medicare:0, notMedicare:0, frustrated:0, retirement:0, urdu:0, poa:0 },
  { center: 'Axxon', medicare:0, notMedicare:0, frustrated:0, retirement:0, urdu:0, poa:0 },
  { center: 'Easylead', medicare:0, notMedicare:0, frustrated:0, retirement:0, urdu:0, poa:0 },
  { center: 'Saddar', medicare:0, notMedicare:0, frustrated:0, retirement:0, urdu:0, poa:0 },
  { center: 'Mars IJP', medicare:0, notMedicare:0, frustrated:0, retirement:0, urdu:0, poa:0 }
]

export default function App(){
  const [dataRows, setDataRows] = useState(initialData)
  const [dark, setDark] = useState(false)
  const [chartMode, setChartMode] = useState('bar') // 'bar' or 'pie'
  const [currentPage, setCurrentPage] = useState('dashboard') // 'dashboard', 'analytics', 'stats-centre', 'stats-team', 'stats-agent', 'performance'
  const [history, setHistory] = useState([])
  const [backendSummary, setBackendSummary] = useState({
    overall_total: 0,
    centers: [],
  })
  const [backendState, setBackendState] = useState({
    loading: false,
    saving: false,
    lastFetchedAt: null,
    lastSavedAt: null,
    error: null
  })
  const tableRef = useRef(null)
  const chartRef = useRef(null)

  useEffect(()=>{
    if(dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [dark])

  const formatTimestamp = useCallback((value) => {
    if (!value) return '—'
    const date = typeof value === 'string' ? new Date(value) : value
    if (Number.isNaN(date.getTime())) return '—'
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }, [])

  const normalizeBackendRecord = useCallback((record) => {
    const normalized = {
      id: record.id,
      center: record.center,
      medicare: Number(record.medicare) || 0,
      notMedicare: Number(record.not_medicare) || 0,
      frustrated: Number(record.frustrated) || 0,
      retirement: Number(record.retirement) || 0,
      urdu: Number(record.urdu) || 0,
      poa: Number(record.poa) || 0,
      total: Number(record.total ?? 0),
      createdAt: record.created_at
    }

    if (!normalized.total) {
      normalized.total = normalized.medicare + normalized.notMedicare + normalized.frustrated + normalized.retirement + normalized.urdu + normalized.poa
    }

    return normalized
  }, [])

  const buildRowsFromHistory = useCallback((records) => {
    if (!Array.isArray(records) || records.length === 0) {
      return initialData.map(row => ({ ...row }))
    }

    const latest = new Map()
    records.forEach((record) => {
      if (!record.center || latest.has(record.center)) return
      latest.set(record.center, {
        center: record.center,
        medicare: record.medicare,
        notMedicare: record.notMedicare,
        frustrated: record.frustrated,
        retirement: record.retirement,
        urdu: record.urdu,
        poa: record.poa
      })
    })

    const ordered = initialData.map(template => {
      if (latest.has(template.center)) {
        const row = latest.get(template.center)
        latest.delete(template.center)
        return row
      }
      return { ...template }
    })

    latest.forEach((value) => ordered.push(value))

    return ordered
  }, [])

  const mapRowsToPayload = useCallback((rows) => (
    rows
      .filter(row => row.center && row.center.trim().length > 0)
      .map(row => ({
        center: row.center.trim(),
        medicare: Math.max(0, Number(row.medicare) || 0),
        not_medicare: Math.max(0, Number(row.notMedicare) || 0),
        frustrated: Math.max(0, Number(row.frustrated) || 0),
        retirement: Math.max(0, Number(row.retirement) || 0),
        urdu: Math.max(0, Number(row.urdu) || 0),
        poa: Math.max(0, Number(row.poa) || 0)
      }))
  ), [])

  const hydrateFromBackend = useCallback(async () => {
    setBackendState(prev => ({ ...prev, loading: true, error: null }))
    try {
      const { data } = await getReports()
      const reports = Array.isArray(data?.reports) ? data.reports : Array.isArray(data) ? data : []
      const normalized = reports.map(normalizeBackendRecord)
      setHistory(normalized)
      setDataRows(buildRowsFromHistory(normalized))
      if (data?.summary) {
        setBackendSummary({
          overall_total: Number(data.summary.overall_total) || 0,
          centers: Array.isArray(data.summary.centers) ? data.summary.centers : [],
        })
      }
      setBackendState(prev => ({
        ...prev,
        loading: false,
        lastFetchedAt: new Date().toISOString()
      }))
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || 'Unable to sync data with backend.'
      setBackendState(prev => ({ ...prev, loading: false, error: message }))
    }
  }, [buildRowsFromHistory, normalizeBackendRecord])

  useEffect(() => {
    hydrateFromBackend()
  }, [hydrateFromBackend])

  const totals = dataRows.map(r => (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa))
  const totalSum = totals.reduce((a,b)=>a+b,0)
  const maxTotal = Math.max(...totals)

  const persistedCentres = useMemo(() => (
    Array.isArray(backendSummary.centers)
      ? backendSummary.centers
          .map((item) => ({
            center: item.center,
            total: Number(item.total) || 0,
            lastSaved: item.last_saved,
          }))
          .sort((a, b) => b.total - a.total)
      : []
  ), [backendSummary])

  const topPersistedCentres = useMemo(() => persistedCentres.slice(0, 5), [persistedCentres])

  const handleSaveToBackend = useCallback(async () => {
    setBackendState(prev => ({ ...prev, saving: true, error: null }))
    try {
      const payload = mapRowsToPayload(dataRows)
      if (payload.length === 0) throw new Error('No rows to save.')
      await createReport(payload)
      await hydrateFromBackend()
      setBackendState(prev => ({
        ...prev,
        saving: false,
        lastSavedAt: new Date().toISOString()
      }))
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || 'Unable to save data to backend.'
      setBackendState(prev => ({ ...prev, saving: false, error: message }))
    }
  }, [dataRows, mapRowsToPayload, hydrateFromBackend])

  const sortRowsByTotal = () => {
    setDataRows(prev => {
      const rows = [...prev]
      rows.sort((a, b) => {
        const totalA = a.medicare + a.notMedicare + a.frustrated + a.retirement + a.urdu + a.poa
        const totalB = b.medicare + b.notMedicare + b.frustrated + b.retirement + b.urdu + b.poa
        return totalB - totalA
      })
      return rows
    })
  }

  // Professional color palette for charts
  const centerColors = [
    '#6366f1', // Indigo
    '#8b5cf6', // Violet
    '#ec4899', // Pink
    '#f43f5e', // Rose
    '#f97316', // Orange
    '#eab308', // Yellow
    '#22c55e', // Emerald
    '#14b8a6', // Teal
    '#06b6d4', // Cyan
    '#3b82f6', // Blue
  ]

  const barData = {
    labels: dataRows.map(r=>r.center),
    datasets: [
      { 
        label: 'Medicare', 
        data: dataRows.map(r=>r.medicare), 
        stack: 'a',
        backgroundColor: '#6366f1',
        borderColor: '#4f46e5',
        borderWidth: 2,
        borderRadius: 4,
        hoverBackgroundColor: '#4f46e5'
      },
      { 
        label: 'Not Medicare A&B', 
        data: dataRows.map(r=>r.notMedicare), 
        stack: 'a',
        backgroundColor: '#8b5cf6',
        borderColor: '#7c3aed',
        borderWidth: 2,
        borderRadius: 4,
        hoverBackgroundColor: '#7c3aed'
      },
      { 
        label: 'Retirement', 
        data: dataRows.map(r=>r.retirement), 
        stack: 'a',
        backgroundColor: '#ec4899',
        borderColor: '#db2777',
        borderWidth: 2,
        borderRadius: 4,
        hoverBackgroundColor: '#db2777'
      },
      { 
        label: 'POA/DM', 
        data: dataRows.map(r=>r.poa), 
        stack: 'a',
        backgroundColor: '#f97316',
        borderColor: '#ea580c',
        borderWidth: 2,
        borderRadius: 4,
        hoverBackgroundColor: '#ea580c'
      },
    ]
  }

  const pieData = {
    labels: dataRows.map(r=>r.center),
    datasets: [{ 
      data: totals, 
      label: 'Total per Center',
      backgroundColor: dataRows.map((_, i) => centerColors[i % centerColors.length]),
      borderColor: dark ? '#1e293b' : '#ffffff',
      borderWidth: 2,
      hoverOffset: 8,
      hoverBorderWidth: 3
    }]
  }

  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      chartBackground: {
        color: dark ? '#0f172a' : '#ffffff'
      },
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12,
            weight: '500'
          },
          color: dark ? '#e2e8f0' : '#475569'
        }
      },
      tooltip: {
        backgroundColor: dark ? '#1e293b' : '#ffffff',
        titleColor: dark ? '#f1f5f9' : '#1e293b',
        bodyColor: dark ? '#cbd5e1' : '#475569',
        borderColor: dark ? '#475569' : '#e2e8f0',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function(context) {
            const label = context.label || ''
            const value = context.parsed || context.parsed.y || 0
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = total ? ((value / total) * 100).toFixed(1) : '0.0'
            return `${label}: ${value} (${percentage}%)`
          }
        }
      }
    },
    scales: chartMode === 'bar' ? {
      x: {
        grid: {
          display: false,
          color: dark ? '#475569' : '#e2e8f0'
        },
        ticks: {
          color: dark ? '#cbd5e1' : '#475569',
          font: {
            size: 11,
            weight: '500'
          }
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
            size: 11,
            weight: '500'
          }
        }
      }
    } : undefined
  }), [dark, chartMode])

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      dark 
        ? 'bg-gradient-to-br from-[#111113] via-[#1a1a2e] to-[#111113]' 
        : 'bg-gradient-to-br from-[#f0fdfa] via-white to-[#ccfbf1]'
    }`}>
      <div className="flex h-screen">
        {/* Sidebar */}
        <Sidebar dark={dark} currentPage={currentPage} setCurrentPage={setCurrentPage} />
        
        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {/* Professional Navbar */}
          <nav className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-500 ${
            dark 
              ? 'bg-[#111113]/95 border-[#32C9B5]/20 shadow-2xl shadow-[#32C9B5]/10' 
              : 'bg-white/98 border-[#32C9B5]/30 shadow-xl shadow-[#32C9B5]/20'
          }`}>
        <div className="max-w-full mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Brand - Moved to Left */}
            <div className="flex items-center space-x-6 flex-shrink-0">
              <div className={`relative p-3 rounded-2xl transition-all duration-500 flex items-center justify-center ${
                dark 
                  ? 'bg-gradient-to-br from-[#32C9B5] to-[#2ba393] shadow-2xl shadow-[#32C9B5]/30' 
                  : 'bg-gradient-to-br from-[#32C9B5] to-[#26a896] shadow-2xl shadow-[#32C9B5]/30'
              }`}>
                <div className="h-8 w-8 flex items-center justify-center">
                  <img 
                    src={MarsLogo} 
                    alt="Mars" 
                    className={`h-7 w-7 transition-all duration-500 ${
                      dark ? 'filter brightness-0 invert' : 'filter brightness-0 contrast-100'
                    }`}
                    style={{ filter: dark ? 'brightness(0) invert(1)' : 'brightness(0) contrast(100)' }}
                  />
                </div>
              </div>
              <div>
                <h1 className={`text-2xl font-bold bg-gradient-to-r ${
                  dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
                } bg-clip-text text-transparent`}>
                  Mars BPO
                </h1>
                <p className={`text-sm font-medium ${
                  dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'
                }`}>
                  Performance Analytics
                </p>
              </div>
            </div>

            {/* Navigation Actions - Removed page navigation from navbar since it's in sidebar */}
            <div className="flex items-center space-x-3">

              {/* Chart Toggle - Only show on dashboard - REMOVED */}

              {/* Refresh */}
              <button
                className={`group relative px-5 py-3 rounded-2xl font-semibold text-sm transition-all duration-500 transform hover:scale-105 hover:shadow-xl ${
                  dark 
                    ? 'bg-[#1a1a2e]/60 text-white hover:bg-[#1a1a2e]/80 border border-[#32C9B5]/20 hover:border-[#32C9B5]/40' 
                    : 'bg-white text-[#111113] hover:bg-gray-50 border border-gray-300 hover:border-gray-400 shadow-md'
                }`}
                onClick={() => window.location.reload()}
                title="Refresh Dashboard"
              >
                <span className="flex items-center space-x-2">
                  <FiRefreshCcw className="h-5 w-5" />
                  <span>Refresh</span>
                </span>
              </button>

              {/* Add Center */}
              <button
                className={`group relative px-5 py-3 rounded-2xl font-semibold text-sm transition-all duration-500 transform hover:scale-105 hover:shadow-xl ${
                  dark 
                    ? 'bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 border border-emerald-600/40 hover:border-emerald-600/60' 
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 hover:border-emerald-300'
                }`}
                onClick={() => {
                  const name = window.prompt('Enter new center name')?.trim()
                  if (!name) return
                  if (dataRows.some(r => r.center.toLowerCase() === name.toLowerCase())) return
                  setDataRows(prev => [...prev, { center: name, medicare:0, notMedicare:0, frustrated:0, retirement:0, urdu:0, poa:0 }])
                }}
                title="Add New Center"
              >
                <span className="flex items-center space-x-2">
                  <FiPlusCircle className="h-5 w-5" />
                  <span>Add Center</span>
                </span>
              </button>

              {/* Delete Center */}
              <button
                className={`group relative px-5 py-3 rounded-2xl font-semibold text-sm transition-all duration-500 transform hover:scale-105 hover:shadow-xl ${
                  dark 
                    ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-600/40 hover:border-red-600/60' 
                    : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 hover:border-red-300'
                }`}
                onClick={() => {
                  if (dataRows.length <= 1) {
                    alert('Cannot delete the last center!')
                    return
                  }
                  const centers = dataRows.map(r => r.center)
                  const selectedCenter = window.prompt(`Select a center to delete:\n${centers.map((c, i) => `${i + 1}. ${c}`).join('\n')}\nEnter center name:`)
                  if (!selectedCenter) return
                  const centerExists = dataRows.some(r => r.center.toLowerCase() === selectedCenter.toLowerCase())
                  if (!centerExists) {
                    alert('Center not found!')
                    return
                  }
                  setDataRows(prev => prev.filter(r => r.center.toLowerCase() !== selectedCenter.toLowerCase()))
                }}
                title="Delete Center"
              >
                <span className="flex items-center space-x-2">
                  <FiTrash2 className="h-5 w-5" />
                  <span>Delete Center</span>
                </span>
              </button>

              {/* Reset Stats */}
              <button
                className={`group relative px-5 py-3 rounded-2xl font-semibold text-sm transition-all duration-500 transform hover:scale-105 hover:shadow-xl ${
                  dark 
                    ? 'bg-rose-600/20 text-rose-400 hover:bg-rose-600/30 border border-rose-600/40 hover:border-rose-600/60' 
                    : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 hover:border-rose-300'
                }`}
                onClick={() => setDataRows(prev => prev.map(r => ({ ...r, medicare:0, notMedicare:0, frustrated:0, retirement:0, urdu:0, poa:0 })))}
                title="Reset Statistics"
              >
                <span className="flex items-center space-x-2">
                  <FiRotateCcw className="h-5 w-5" />
                  <span>Reset</span>
                </span>
              </button>

              {/* Download Buttons */}
              <div className="flex items-center space-x-2 pl-3 border-l border-gray-300 dark:border-[#32C9B5]/30">
                <button
                  className={`group relative px-4 py-3 rounded-2xl font-semibold text-sm transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
                    dark 
                      ? 'bg-gradient-to-r from-[#32C9B5] to-[#2ba393] text-white hover:from-[#5ee7d4] hover:to-[#32C9B5] shadow-2xl shadow-[#32C9B5]/30' 
                      : 'bg-gradient-to-r from-[#32C9B5] to-[#26a896] text-white hover:from-[#26a896] hover:to-[#1f8a7a] shadow-2xl shadow-[#32C9B5]/30'
                  }`}
                  onClick={async () => {
                    // Create a comprehensive professional dashboard image
                    const isDarkExport = document.documentElement.classList.contains('dark')
                    const dashboardContainer = document.createElement('div')
                    dashboardContainer.style.width = '1200px'
                    dashboardContainer.style.margin = '0 auto'
                    dashboardContainer.style.padding = '40px'
                    dashboardContainer.style.borderRadius = '24px'
                    dashboardContainer.style.background = isDarkExport
                      ? 'linear-gradient(135deg, #0f172a, #05060a)'
                      : 'linear-gradient(135deg, #f0fdfa, #ffffff)'
                    dashboardContainer.style.boxShadow = isDarkExport
                      ? '0 20px 60px rgba(0,0,0,0.6)'
                      : '0 20px 60px rgba(50, 201, 181, 0.25)'
                    dashboardContainer.style.fontFamily = 'system-ui, -apple-system, sans-serif'
                    dashboardContainer.style.borderRadius = '20px'
                    dashboardContainer.style.boxShadow = '0 25px 80px rgba(0,0,0,0.4)'
                    
                    // Professional header with logo
                    const header = document.createElement('div')
                    header.style.textAlign = 'center'
                    header.style.marginBottom = '40px'
                    header.style.color = isDarkExport ? '#ffffff' : '#0f172a'
                    header.innerHTML = `
                      <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                        <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #32C9B5, #2ba393); border-radius: 15px; display: flex; align-items: center; justify-content: center; margin-right: 20px; box-shadow: 0 8px 32px rgba(50, 201, 181, 0.3);">
                          <div style="width: 40px; height: 40px; background: #111113; border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                            <span style="font-size: 24px; font-weight: bold; color: #32C9B5;">M</span>
                          </div>
                        </div>
                        <div style="text-align: left;">
                          <h1 style="font-size: 42px; font-weight: bold; color: #32C9B5; margin: 0; line-height: 1.2;">
                            Mars BPO Performance
                          </h1>
                          <p style="font-size: 20px; color: #32C9B5; margin: 5px 0 0 0; opacity: 0.9;">
                            Analytics Dashboard Report
                          </p>
                        </div>
                      </div>
                      <p style="font-size: 16px; color: #32C9B5; margin: 15px 0 0 0; opacity: 0.8;">
                        Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
                      </p>
                    `
                    
                    // Executive Summary Stats
                    const executiveSummary = document.createElement('div')
                    executiveSummary.style.marginBottom = '40px'
                    executiveSummary.innerHTML = `
                      <h2 style="font-size: 28px; font-weight: bold; color: #32C9B5; margin-bottom: 25px; text-align: center;">
                        Executive Summary
                      </h2>
                    `
                    
                    const statsGrid = document.createElement('div')
                    statsGrid.style.display = 'grid'
                    statsGrid.style.gridTemplateColumns = 'repeat(4, 1fr)'
                    statsGrid.style.gap = '20px'
                    statsGrid.style.marginBottom = '40px'
                    
                    const activeCenters = dataRows.filter(r => totals[dataRows.indexOf(r)] > 0).length
                    const avgPerCenter = dataRows.length > 0 ? (totalSum / dataRows.length).toFixed(1) : 0
                    const highestCenter = dataRows.length > 0 ? dataRows[totals.indexOf(Math.max(...totals))].center : 'N/A'
                    const highestValue = Math.max(...totals)
                    
                    statsGrid.innerHTML = `
                      <div style="padding: 25px; border-radius: 16px; background: linear-gradient(135deg, rgba(50, 201, 181, 0.15), rgba(50, 201, 181, 0.05)); border: 2px solid rgba(50, 201, 181, 0.4); text-align: center; box-shadow: 0 10px 40px rgba(50, 201, 181, 0.15);">
                        <div style="font-size: 16px; color: #32C9B5; margin-bottom: 12px; font-weight: 600;">Total Incidents</div>
                        <div style="font-size: 48px; font-weight: bold; color: #32C9B5; line-height: 1; margin-bottom: 8px;">${totalSum}</div>
                        <div style="font-size: 14px; color: #32C9B5; opacity: 0.8;">Across all centers</div>
                      </div>
                      <div style="padding: 25px; border-radius: 16px; background: linear-gradient(135deg, rgba(50, 201, 181, 0.15), rgba(50, 201, 181, 0.05)); border: 2px solid rgba(50, 201, 181, 0.4); text-align: center; box-shadow: 0 10px 40px rgba(50, 201, 181, 0.15);">
                        <div style="font-size: 16px; color: #32C9B5; margin-bottom: 12px; font-weight: 600;">Active Centers</div>
                        <div style="font-size: 48px; font-weight: bold; color: #32C9B5; line-height: 1; margin-bottom: 8px;">${activeCenters}</div>
                        <div style="font-size: 14px; color: #32C9B5; opacity: 0.8;">With recorded data</div>
                      </div>
                      <div style="padding: 25px; border-radius: 16px; background: linear-gradient(135deg, rgba(50, 201, 181, 0.15), rgba(50, 201, 181, 0.05)); border: 2px solid rgba(50, 201, 181, 0.4); text-align: center; box-shadow: 0 10px 40px rgba(50, 201, 181, 0.15);">
                        <div style="font-size: 16px; color: #32C9B5; margin-bottom: 12px; font-weight: 600;">Average per Center</div>
                        <div style="font-size: 48px; font-weight: bold; color: #32C9B5; line-height: 1; margin-bottom: 8px;">${avgPerCenter}</div>
                        <div style="font-size: 14px; color: #32C9B5; opacity: 0.8;">Incidents per center</div>
                      </div>
                      <div style="padding: 25px; border-radius: 16px; background: linear-gradient(135deg, rgba(220, 38, 38, 0.15), rgba(220, 38, 38, 0.05)); border: 2px solid rgba(220, 38, 38, 0.4); text-align: center; box-shadow: 0 10px 40px rgba(220, 38, 38, 0.15);">
                        <div style="font-size: 16px; color: #ef4444; margin-bottom: 12px; font-weight: 600;">Highest Center</div>
                        <div style="font-size: 36px; font-weight: bold; color: #ef4444; line-height: 1; margin-bottom: 8px;">${highestCenter}</div>
                        <div style="font-size: 18px; color: #ef4444; font-weight: bold;">${highestValue} incidents</div>
                      </div>
                    `
                    
                    // Performance Chart Section
                    const chartSection = document.createElement('div')
                    chartSection.style.marginBottom = '40px'
                    chartSection.style.padding = '30px'
                    chartSection.style.borderRadius = '16px'
                    chartSection.style.background = isDarkExport ? 'rgba(15, 23, 42, 0.6)' : '#ffffff'
                    chartSection.style.border = '2px solid rgba(50, 201, 181, 0.2)'
                    chartSection.innerHTML = `
                      <h2 style="font-size: 28px; font-weight: bold; color: #32C9B5; margin-bottom: 25px; text-align: center;">
                        Performance Distribution Chart
                      </h2>
                    `
                    
                    // Create bar chart
                    const chartContainer = document.createElement('div')
                    chartContainer.style.height = '350px'
                    chartContainer.style.position = 'relative'
                    chartContainer.style.padding = '20px'
                    chartContainer.style.background = 'rgba(0,0,0,0.2)'
                    chartContainer.style.borderRadius = '12px'
                    
                    // Chart bars
                    const chartBars = document.createElement('div')
                    chartBars.style.display = 'flex'
                    chartBars.style.alignItems = 'flex-end'
                    chartBars.style.justifyContent = 'space-around'
                    chartBars.style.height = '280px'
                    chartBars.style.padding = '0 20px'
                    
                    const maxChartValue = Math.max(...totals)
                    dataRows.forEach((r, i) => {
                      const barHeight = maxChartValue > 0 ? (totals[i] / maxChartValue) * 250 : 0
                      const barColor = totals[i] === Math.max(...totals) && totals[i] > 0 ? '#dc2626' : 
                                     totals[i] === 0 ? '#16a34a' : 
                                     totals[i] <= 2 ? '#ea580c' : '#32C9B5'
                      
                      const barGroup = document.createElement('div')
                      barGroup.style.display = 'flex'
                      barGroup.style.flexDirection = 'column'
                      barGroup.style.alignItems = 'center'
                      barGroup.style.position = 'relative'
                      
                      barGroup.innerHTML = `
                        <div style="font-size: 16px; font-weight: bold; color: ${barColor}; margin-bottom: 8px; position: absolute; top: -25px;">${totals[i]}</div>
                        <div style="width: 80px; height: ${barHeight}px; background: linear-gradient(to top, ${barColor}, ${barColor}dd); border-radius: 8px 8px 0 0; box-shadow: 0 4px 20px ${barColor}40; position: relative; transition: all 0.3s ease;">
                          <div style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); width: 100px; text-align: center; font-size: 12px; font-weight: bold; color: #ffffff; white-space: nowrap;">
                            ${r.center}
                          </div>
                        </div>
                      `
                      
                      chartBars.appendChild(barGroup)
                    })
                    
                    chartContainer.appendChild(chartBars)
                    chartSection.appendChild(chartContainer)
                    
                    // Detailed Data Table
                    const tableSection = document.createElement('div')
                    tableSection.style.marginBottom = '30px'
                    tableSection.innerHTML = `
                      <h2 style="font-size: 28px; font-weight: bold; color: #32C9B5; margin-bottom: 25px; text-align: center;">
                        Detailed Performance Data
                      </h2>
                    `
                    
                    const table = document.createElement('table')
                    table.style.width = '100%'
                    table.style.borderCollapse = 'collapse'
                    table.style.borderRadius = '12px'
                    table.style.overflow = 'hidden'
                    table.style.boxShadow = '0 10px 40px rgba(0,0,0,0.3)'
                    
                    // Table header
                    const thead = document.createElement('thead')
                    thead.innerHTML = `
                      <tr style="background: linear-gradient(135deg, rgba(50, 201, 181, 0.2), rgba(50, 201, 181, 0.1));">
                        <th style="padding: 18px; border: 1px solid #32C9B5; color: ${isDarkExport ? '#32C9B5' : '#0f172a'}; font-weight: bold; text-align: center; font-size: 14px;">Center Name</th>
                        <th style="padding: 18px; border: 1px solid #32C9B5; color: #32C9B5; font-weight: bold; text-align: center; font-size: 14px;">Medicare</th>
                        <th style="padding: 18px; border: 1px solid #32C9B5; color: #32C9B5; font-weight: bold; text-align: center; font-size: 14px;">Not Medicare</th>
                        <th style="padding: 18px; border: 1px solid #32C9B5; color: #32C9B5; font-weight: bold; text-align: center; font-size: 14px;">Frustrated</th>
                        <th style="padding: 18px; border: 1px solid #32C9B5; color: #32C9B5; font-weight: bold; text-align: center; font-size: 14px;">Retirement</th>
                        <th style="padding: 18px; border: 1px solid #32C9B5; color: #32C9B5; font-weight: bold; text-align: center; font-size: 14px;">Urdu</th>
                        <th style="padding: 18px; border: 1px solid #32C9B5; color: #32C9B5; font-weight: bold; text-align: center; font-size: 14px;">POA/DM</th>
                        <th style="padding: 18px; border: 1px solid #32C9B5; color: #32C9B5; font-weight: bold; text-align: center; font-size: 14px;">Total</th>
                      </tr>
                    `
                    
                    // Table body
                    const tbody = document.createElement('tbody')
                    dataRows.forEach((r, i) => {
                      const row = document.createElement('tr')
                      const totalColor = totals[i] === Math.max(...totals) && totals[i] > 0 ? '#dc2626' : 
                                        totals[i] === 0 ? '#16a34a' : 
                                        totals[i] <= 2 ? '#ea580c' : '#32C9B5'
                      const rowBg = i % 2 === 0
                        ? (isDarkExport ? 'rgba(50, 201, 181, 0.02)' : 'rgba(50, 201, 181, 0.08)')
                        : 'transparent'
                      
                      row.innerHTML = `
                        <td style="padding: 16px; border: 1px solid #32C9B5; color: ${isDarkExport ? '#ffffff' : '#0f172a'}; text-align: center; font-weight: bold; font-size: 14px; background: ${rowBg};">${r.center}</td>
                        <td style="padding: 16px; border: 1px solid #32C9B5; color: ${isDarkExport ? '#ffffff' : '#0f172a'}; text-align: center; font-weight: bold; font-size: 14px; background: ${rowBg};">${r.medicare}</td>
                        <td style="padding: 16px; border: 1px solid #32C9B5; color: #ffffff; text-align: center; font-weight: bold; font-size: 14px; background: ${rowBg};">${r.notMedicare}</td>
                        <td style="padding: 16px; border: 1px solid #32C9B5; color: #ffffff; text-align: center; font-weight: bold; font-size: 14px; background: ${rowBg};">${r.frustrated}</td>
                        <td style="padding: 16px; border: 1px solid #32C9B5; color: #ffffff; text-align: center; font-weight: bold; font-size: 14px; background: ${rowBg};">${r.retirement}</td>
                        <td style="padding: 16px; border: 1px solid #32C9B5; color: #ffffff; text-align: center; font-weight: bold; font-size: 14px; background: ${rowBg};">${r.urdu}</td>
                        <td style="padding: 16px; border: 1px solid #32C9B5; color: #ffffff; text-align: center; font-weight: bold; font-size: 14px; background: ${rowBg};">${r.poa}</td>
                        <td style="padding: 16px; border: 1px solid #32C9B5; color: ${totalColor}; text-align: center; font-weight: bold; font-size: 18px; background: ${rowBg};">${totals[i]}</td>
                      `
                      tbody.appendChild(row)
                    })
                    
                    table.appendChild(thead)
                    table.appendChild(tbody)
                    tableSection.appendChild(table)
                    
                    // Professional footer
                    const footer = document.createElement('div')
                    footer.style.marginTop = '40px'
                    footer.style.paddingTop = '30px'
                    footer.style.borderTop = '3px solid rgba(50, 201, 181, 0.3)'
                    footer.style.textAlign = 'center'
                    footer.innerHTML = `
                      <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 15px;">
                        <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #32C9B5, #2ba393); border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-right: 15px; box-shadow: 0 6px 20px rgba(50, 201, 181, 0.3);">
                          <span style="font-size: 20px; font-weight: bold; color: ${isDarkExport ? '#111113' : '#ffffff'};">M</span>
                        </div>
                        <div style="text-align: left;">
                          <div style="font-size: 18px; font-weight: bold; color: #32C9B5;">Mars BPO Performance Management</div>
                          <div style="font-size: 14px; color: #32C9B5; opacity: 0.8;">Professional Analytics Dashboard System</div>
                        </div>
                      </div>
                      <div style="font-size: 12px; color: #32C9B5; opacity: 0.7; margin-top: 10px;">
                        Report ID: MARS-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}
                      </div>
                    `
                    
                    // Assemble complete dashboard
                    dashboardContainer.appendChild(header)
                    dashboardContainer.appendChild(executiveSummary)
                    dashboardContainer.appendChild(statsGrid)
                    dashboardContainer.appendChild(chartSection)
                    dashboardContainer.appendChild(tableSection)
                    dashboardContainer.appendChild(footer)
                    
                    document.body.appendChild(dashboardContainer)
                    
                    // Download as ultra-high quality image
                    try {
                      const dataUrl = await toPng(dashboardContainer, { 
                        cacheBust: true, 
                        pixelRatio: 4,
                        backgroundColor: '#111113',
                        width: 1200,
                        height: dashboardContainer.scrollHeight,
                        style: {
                          transform: 'scale(1)',
                          transformOrigin: 'top left'
                        }
                      })
                      const link = document.createElement('a')
                      link.download = `mars-dashboard-report-${new Date().toISOString().split('T')[0]}.png`
                      link.href = dataUrl
                      link.click()
                    } catch (error) {
                      console.error('Error generating dashboard image:', error)
                    } finally {
                      document.body.removeChild(dashboardContainer)
                    }
                  }}
                  title="Download Table as Image"
                >
                  <span className="flex items-center space-x-2">
                    <FiDownload className="h-5 w-5" />
                    <span>Table</span>
                  </span>
                </button>

                <button
                  className={`group relative px-4 py-3 rounded-2xl font-semibold text-sm transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
                    dark 
                      ? 'bg-gradient-to-r from-[#5ee7d4] to-[#32C9B5] text-white hover:from-[#32C9B5] hover:to-[#2ba393] shadow-2xl shadow-[#5ee7d4]/30' 
                      : 'bg-gradient-to-r from-[#26a896] to-[#32C9B5] text-white hover:from-[#1f8a7a] hover:to-[#26a896] shadow-2xl shadow-[#26a896]/30'
                  }`}
                  onClick={async () => {
                    if (!chartRef.current) return
                    const dataUrl = await toPng(chartRef.current, { cacheBust: true, pixelRatio: 2 })
                    const link = document.createElement('a')
                    link.download = 'mars-stats-chart.png'
                    link.href = dataUrl
                    link.click()
                  }}
                  title="Download Chart as Image"
                >
                  <span className="flex items-center space-x-2">
                    <FiDownload className="h-5 w-5" />
                    <span>Chart</span>
                  </span>
                </button>
              </div>

              {/* Theme Toggle */}
              <button
                className={`relative p-4 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
                  dark 
                    ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-white hover:from-amber-400 hover:to-orange-500 shadow-2xl shadow-amber-500/30' 
                    : 'bg-gradient-to-br from-[#111113] to-[#2a2a3e] text-white hover:from-[#2a2a3e] hover:to-[#111113] shadow-2xl shadow-[#111113]/30'
                }`}
                onClick={() => setDark(v => !v)}
                title="Toggle Theme"
              >
                {dark ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
        </nav>

        {/* Main Content Area */}
        <main className="p-6">
          {currentPage === 'dashboard' ? (
            <>
              <header className="mb-8">
                <div className={`text-center py-8 rounded-3xl backdrop-blur-xl transition-all duration-500 ${
                  dark 
                    ? 'bg-gradient-to-br from-[#1a1a2e]/60 to-[#111113]/60 border border-[#32C9B5]/30 shadow-2xl shadow-[#32C9B5]/10' 
                    : 'bg-gradient-to-br from-[#32C9B5]/10 to-white border border-[#32C9B5]/20 shadow-2xl shadow-[#32C9B5]/15'
                }`}>
                  <h2 className={`text-3xl font-bold mb-3 bg-gradient-to-r ${
                    dark ? 'from-[#32C9B5] via-[#5ee7d4] to-[#32C9B5]' : 'from-[#111113] via-[#32C9B5] to-[#111113]'
                  } bg-clip-text text-transparent`}>
                    Mars BPO Performance Dashboard
                  </h2>
                  <p className={`text-base font-medium ${
                    dark ? 'text-[#32C9B5]/90' : 'text-[#111113]/80'
                  }`}>
                    Real-time center-level analytics and performance insights
                  </p>
                </div>
              </header>

              {/* Backend Sync + Summary */}
              <section className="mb-8 space-y-4">
                {backendState.error && (
                  <div className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-sm font-semibold ${
                    dark
                      ? 'bg-red-500/10 text-red-300 border-red-500/40'
                      : 'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    <div className="flex items-center space-x-3">
                      <FiAlertTriangle className="h-5 w-5" />
                      <span>{backendState.error}</span>
                    </div>
                    <button
                      className={`text-xs font-bold uppercase tracking-wide ${
                        dark ? 'text-red-200' : 'text-red-600'
                      }`}
                      onClick={() => setBackendState(prev => ({ ...prev, error: null }))}
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                <div className="grid gap-6 lg:grid-cols-3">
                  <div className={`rounded-3xl p-6 border backdrop-blur-xl transition-all duration-500 ${
                    dark
                      ? 'bg-[#111113]/60 border-[#32C9B5]/30 shadow-[#32C9B5]/15'
                      : 'bg-white/95 border-[#32C9B5]/10 shadow-[#32C9B5]/10'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className={`text-sm font-semibold uppercase tracking-wide ${
                          dark ? 'text-[#5ee7d4]/70' : 'text-emerald-600'
                        }`}>
                          Backend Sync
                        </p>
                        <h3 className={`text-2xl font-bold ${
                          dark ? 'text-white' : 'text-[#111113]'
                        }`}>
                          {backendState.saving ? 'Saving Data…' : backendState.loading ? 'Refreshing…' : 'All changes tracked'}
                        </h3>
                      </div>
                      <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                        backendState.saving
                          ? 'bg-amber-500/20 text-amber-400'
                          : backendState.loading
                          ? 'bg-sky-500/20 text-sky-400'
                          : 'bg-emerald-500/15 text-emerald-400'
                      }`}>
                        <FiDatabase className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="space-y-2 text-sm font-semibold">
                      <div className="flex items-center justify-between">
                        <span className={dark ? 'text-slate-300' : 'text-slate-600'}>Last Saved</span>
                        <span className={dark ? 'text-white' : 'text-slate-900'}>
                          {formatTimestamp(backendState.lastSavedAt)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={dark ? 'text-slate-300' : 'text-slate-600'}>Last Synced</span>
                        <span className={dark ? 'text-white' : 'text-slate-900'}>
                          {formatTimestamp(backendState.lastFetchedAt)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={handleSaveToBackend}
                      disabled={backendState.saving}
                      className={`mt-6 w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                        backendState.saving
                          ? 'opacity-70 cursor-not-allowed'
                          : 'hover:shadow-xl'
                      } ${
                        dark
                          ? 'bg-gradient-to-r from-[#32C9B5] to-[#5ee7d4] text-[#0b1c17]'
                          : 'bg-gradient-to-r from-[#0f766e] to-[#32C9B5] text-white'
                      }`}
                    >
                      <FiSave className="h-4 w-4" />
                      <span>{backendState.saving ? 'Saving…' : 'Save changes to backend'}</span>
                    </button>
                    <button
                      onClick={hydrateFromBackend}
                      disabled={backendState.loading}
                      className={`mt-3 w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-2xl text-xs font-semibold uppercase tracking-wide transition ${
                        backendState.loading
                          ? 'opacity-70 cursor-not-allowed'
                          : ''
                      } ${
                        dark
                          ? 'text-[#5ee7d4] hover:text-white'
                          : 'text-emerald-700 hover:text-emerald-900'
                      }`}
                    >
                      <FiRefreshCcw className="h-4 w-4" />
                      <span>Refresh from backend</span>
                    </button>
                  </div>

                  <div className={`rounded-3xl p-6 border backdrop-blur-xl transition-all duration-500 ${
                    dark
                      ? 'bg-[#1a1f2c]/70 border-[#32C9B5]/20'
                      : 'bg-slate-50 border-[#32C9B5]/10'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className={`text-sm font-semibold uppercase tracking-wide ${
                          dark ? 'text-[#32C9B5]/70' : 'text-slate-500'
                        }`}>
                          Persisted Total
                        </p>
                        <h3 className={`text-3xl font-black ${
                          dark ? 'text-white' : 'text-[#111113]'
                        }`}>
                          {backendSummary.overall_total.toLocaleString()}
                        </h3>
                      </div>
                      <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                        dark ? 'bg-slate-800 text-[#5ee7d4]' : 'bg-white text-[#0f766e] shadow-md'
                      }`}>
                        <FiTrendingUp className="h-6 w-6" />
                      </div>
                    </div>
                    <p className={`text-sm mb-4 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                      Unique centers reporting: {persistedCentres.length}
                    </p>
                    <div className="space-y-3">
                      {topPersistedCentres.length === 0 ? (
                        <p className={`text-sm font-semibold ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                          No snapshots saved yet. Save your first entry to start building history.
                        </p>
                      ) : (
                        topPersistedCentres.map((centre) => (
                          <div key={centre.center} className="flex items-center justify-between text-sm font-semibold">
                            <div className="flex items-center space-x-2">
                              <div className={`h-2 w-2 rounded-full ${dark ? 'bg-[#5ee7d4]' : 'bg-emerald-500'}`}></div>
                              <span className={dark ? 'text-white' : 'text-slate-800'}>{centre.center}</span>
                            </div>
                            <div className="text-right">
                              <p className={dark ? 'text-[#5ee7d4]' : 'text-emerald-600'}>{centre.total.toLocaleString()}</p>
                              <p className={`text-[11px] uppercase tracking-wide ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                                {formatTimestamp(centre.lastSaved)}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className={`rounded-3xl p-6 border backdrop-blur-xl transition-all duration-500 ${
                    dark
                      ? 'bg-[#1a1a2e]/70 border-[#32C9B5]/20'
                      : 'bg-white border-[#32C9B5]/10'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className={`text-sm font-semibold uppercase tracking-wide ${
                          dark ? 'text-[#32C9B5]/70' : 'text-slate-500'
                        }`}>
                          Local Working Copy
                        </p>
                        <h3 className={`text-3xl font-black ${
                          dark ? 'text-white' : 'text-[#111113]'
                        }`}>
                          {totalSum.toLocaleString()}
                        </h3>
                      </div>
                      <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                        dark ? 'bg-slate-800 text-[#5ee7d4]' : 'bg-emerald-50 text-emerald-600'
                      }`}>
                        <FiBarChart className="h-6 w-6" />
                      </div>
                    </div>
                    <p className={`text-sm ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                      Keep editing freely. Hit “Save changes to backend” whenever you’re ready to capture a snapshot on the server.
                    </p>
                  </div>
                </div>
              </section>

              <section className="space-y-8">
                <div>
                  <div ref={tableRef} className={`rounded-3xl backdrop-blur-xl border transition-all duration-500 shadow-2xl ${
                    dark 
                      ? 'bg-[#1a1a2e]/40 border-[#32C9B5]/30 shadow-[#32C9B5]/10' 
                      : 'bg-white/95 border-[#32C9B5]/20 shadow-[#32C9B5]/15'
                  }`}>
                  <div className={`p-8 border-b transition-all duration-500 ${
                    dark ? 'border-[#32C9B5]/30' : 'border-[#32C9B5]/20'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`text-2xl font-bold bg-gradient-to-r ${
                          dark ? 'from-[#32C9B5] to-[#5ee7d4]' : 'from-[#111113] to-[#32C9B5]'
                        } bg-clip-text text-transparent`}>
                          Centers Performance Table
                        </h3>
                        <p className={`text-base mt-2 ${dark ? 'text-[#32C9B5]/80' : 'text-[#111113]/70'}`}>
                          Detailed metrics across all centers
                        </p>
                      </div>
                      {/* Rows auto-sort after each input blur */}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="overflow-x-auto">
                      <table className="w-full text-base">
                        <thead>
                          <tr className={`text-sm font-semibold uppercase tracking-wider ${
                            dark ? 'text-[#32C9B5]' : 'text-[#111113]'
                          }`}>
                            <th className="p-4 text-center relative">
                              <div className={`absolute inset-1 rounded-xl bg-gradient-to-br ${
                                dark 
                                  ? 'from-[#32C9B5]/10 to-[#32C9B5]/5 border border-[#32C9B5]/30 shadow-lg shadow-[#32C9B5]/15' 
                                  : 'from-[#32C9B5]/5 to-[#32C9B5]/2 border border-[#32C9B5]/40 shadow-lg shadow-[#32C9B5]/20'
                              }`}></div>
                              <span className="relative z-10 font-bold">Center Name</span>
                            </th>
                            <th className="p-4 text-center relative">
                              <div className={`absolute inset-1 rounded-xl bg-gradient-to-br ${
                                dark 
                                  ? 'from-[#32C9B5]/10 to-[#32C9B5]/5 border border-[#32C9B5]/30 shadow-lg shadow-[#32C9B5]/15' 
                                  : 'from-[#32C9B5]/5 to-[#32C9B5]/2 border border-[#32C9B5]/40 shadow-lg shadow-[#32C9B5]/20'
                              }`}></div>
                              <span className="relative z-10 font-bold">Medicare Card</span>
                            </th>
                            <th className="p-4 text-center relative">
                              <div className={`absolute inset-1 rounded-xl bg-gradient-to-br ${
                                dark 
                                  ? 'from-[#32C9B5]/10 to-[#32C9B5]/5 border border-[#32C9B5]/30 shadow-lg shadow-[#32C9B5]/15' 
                                  : 'from-[#32C9B5]/5 to-[#32C9B5]/2 border border-[#32C9B5]/40 shadow-lg shadow-[#32C9B5]/20'
                              }`}></div>
                              <span className="relative z-10 font-bold">Not Have Medicare A & B</span>
                            </th>
                            <th className="p-4 text-center relative">
                              <div className={`absolute inset-1 rounded-xl bg-gradient-to-br ${
                                dark 
                                  ? 'from-[#32C9B5]/10 to-[#32C9B5]/5 border border-[#32C9B5]/30 shadow-lg shadow-[#32C9B5]/15' 
                                  : 'from-[#32C9B5]/5 to-[#32C9B5]/2 border border-[#32C9B5]/40 shadow-lg shadow-[#32C9B5]/20'
                              }`}></div>
                              <span className="relative z-10 font-bold">Frustrated</span>
                            </th>
                            <th className="p-4 text-center relative">
                              <div className={`absolute inset-1 rounded-xl bg-gradient-to-br ${
                                dark 
                                  ? 'from-[#32C9B5]/10 to-[#32C9B5]/5 border border-[#32C9B5]/30 shadow-lg shadow-[#32C9B5]/15' 
                                  : 'from-[#32C9B5]/5 to-[#32C9B5]/2 border border-[#32C9B5]/40 shadow-lg shadow-[#32C9B5]/20'
                              }`}></div>
                              <span className="relative z-10 font-bold">Retirement</span>
                            </th>
                            <th className="p-4 text-center relative">
                              <div className={`absolute inset-1 rounded-xl bg-gradient-to-br ${
                                dark 
                                  ? 'from-[#32C9B5]/10 to-[#32C9B5]/5 border border-[#32C9B5]/30 shadow-lg shadow-[#32C9B5]/15' 
                                  : 'from-[#32C9B5]/5 to-[#32C9B5]/2 border border-[#32C9B5]/40 shadow-lg shadow-[#32C9B5]/20'
                              }`}></div>
                              <span className="relative z-10 font-bold">Urdu</span>
                            </th>
                            <th className="p-4 text-center relative">
                              <div className={`absolute inset-1 rounded-xl bg-gradient-to-br ${
                                dark 
                                  ? 'from-[#32C9B5]/10 to-[#32C9B5]/5 border border-[#32C9B5]/30 shadow-lg shadow-[#32C9B5]/15' 
                                  : 'from-[#32C9B5]/5 to-[#32C9B5]/2 border border-[#32C9B5]/40 shadow-lg shadow-[#32C9B5]/20'
                              }`}></div>
                              <span className="relative z-10 font-bold">POA/DM</span>
                            </th>
                            <th className="p-4 text-center relative">
                              <div className={`absolute inset-1 rounded-xl bg-gradient-to-br ${
                                dark 
                                  ? 'from-[#32C9B5]/10 to-[#32C9B5]/5 border border-[#32C9B5]/30 shadow-lg shadow-[#32C9B5]/15' 
                                  : 'from-[#32C9B5]/5 to-[#32C9B5]/2 border border-[#32C9B5]/40 shadow-lg shadow-[#32C9B5]/20'
                              }`}></div>
                              <span className="relative z-10 font-bold">Total</span>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {dataRows.map((r,i)=>(
                            <tr key={i} className={`border-t transition-all duration-300 hover:bg-slate-50 dark:hover:bg-[#1A2733] ${
                              dark ? 'border-[#32C9B5]/20' : 'border-[#32C9B5]/20'
                            }`}>
                              <td className={`p-4 font-semibold text-lg text-center relative ${dark ? 'text-[#32C9B5]' : 'text-[#111113]'}`}>
                            <div className={`absolute inset-1 rounded-xl bg-gradient-to-br transition-all duration-300 hover:shadow-lg ${
                              dark 
                                ? 'from-[#32C9B5]/18 to-[#32C9B5]/12 border border-[#32C9B5]/30 shadow-md shadow-[#32C9B5]/10' 
                                : 'from-[#32C9B5]/12 to-[#32C9B5]/18 border border-[#32C9B5]/40 shadow-md shadow-[#32C9B5]/15'
                            }`}></div>
                            <span className="relative z-10 font-bold">{r.center}</span>
                          </td>
                              <td className={`p-4 text-center ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                                <input type="number" value={r.medicare} onChange={e=>{const v=parseInt(e.target.value)||0; setDataRows(prev=>prev.map((row,j)=>j===dataRows.indexOf(r)?{...row,medicare:v}:row))}} onBlur={sortRowsByTotal} className={`w-24 px-3 py-2 rounded-xl border transition-all duration-300 text-base font-bold text-center ${
                                dark ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
                              }`} min="0" />
                              </td>
                              <td className={`p-4 text-center ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                                <input type="number" value={r.notMedicare} onChange={e=>{const v=parseInt(e.target.value)||0; setDataRows(prev=>prev.map((row,j)=>j===dataRows.indexOf(r)?{...row,notMedicare:v}:row))}} onBlur={sortRowsByTotal} className={`w-24 px-3 py-2 rounded-xl border transition-all duration-300 text-base font-bold text-center ${
                                dark ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
                              }`} min="0" />
                              </td>
                              <td className={`p-4 text-center ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                                <input type="number" value={r.frustrated} onChange={e=>{const v=parseInt(e.target.value)||0; setDataRows(prev=>prev.map((row,j)=>j===dataRows.indexOf(r)?{...row,frustrated:v}:row))}} onBlur={sortRowsByTotal} className={`w-24 px-3 py-2 rounded-xl border transition-all duration-300 text-base font-bold text-center ${
                                dark ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
                              }`} min="0" />
                              </td>
                              <td className={`p-4 text-center ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                                <input type="number" value={r.retirement} onChange={e=>{const v=parseInt(e.target.value)||0; setDataRows(prev=>prev.map((row,j)=>j===dataRows.indexOf(r)?{...row,retirement:v}:row))}} onBlur={sortRowsByTotal} className={`w-24 px-3 py-2 rounded-xl border transition-all duration-300 text-base font-bold text-center ${
                                dark ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
                              }`} min="0" />
                              </td>
                              <td className={`p-4 text-center ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                                <input type="number" value={r.urdu} onChange={e=>{const v=parseInt(e.target.value)||0; setDataRows(prev=>prev.map((row,j)=>j===dataRows.indexOf(r)?{...row,urdu:v}:row))}} onBlur={sortRowsByTotal} className={`w-24 px-3 py-2 rounded-xl border transition-all duration-300 text-base font-bold text-center ${
                                dark ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
                              }`} min="0" />
                              </td>
                              <td className={`p-4 text-center ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                                <input type="number" value={r.poa} onChange={e=>{const v=parseInt(e.target.value)||0; setDataRows(prev=>prev.map((row,j)=>j===dataRows.indexOf(r)?{...row,poa:v}:row))}} onBlur={sortRowsByTotal} className={`w-24 px-3 py-2 rounded-xl border transition-all duration-300 text-base font-bold text-center ${
                                dark ? 'bg-[#1a1a2e]/60 border-[#32C9B5]/30 text-[#32C9B5] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20' : 'bg-white border-[#32C9B5]/30 text-[#111113] focus:border-[#32C9B5] focus:ring-2 focus:ring-[#32C9B5]/20'
                              }`} min="0" />
                              </td>
                              <td className={`p-4 font-black text-2xl text-center relative ${
                            (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa) === maxTotal && (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa) > 0
                              ? 'text-red-600 dark:text-red-400' 
                              : (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa) === 0
                              ? 'text-green-600 dark:text-green-400'
                              : (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa) <= 2
                              ? 'text-orange-600 dark:text-orange-400'
                              : 'text-[#32C9B5] dark:text-[#5ee7d4]'
                          }`}>
                            <div className={`absolute inset-1 rounded-full transition-all duration-300 ${
                              (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa) === maxTotal && (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa) > 0
                                ? 'bg-gradient-to-br from-red-500/10 to-red-500/5 shadow-lg shadow-red-500/15' 
                                : (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa) === 0
                                ? 'bg-gradient-to-br from-green-500/10 to-green-500/5 shadow-lg shadow-green-500/15'
                                : (r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa) <= 2
                                ? 'bg-gradient-to-br from-orange-500/10 to-orange-500/5 shadow-lg shadow-orange-500/15'
                                : 'bg-gradient-to-br from-[#32C9B5]/10 to-[#32C9B5]/5 shadow-lg shadow-[#32C9B5]/15'
                            }`}></div>
                            <span className="relative z-10 font-bold">
                              {r.medicare + r.notMedicare + r.frustrated + r.retirement + r.urdu + r.poa}
                            </span>
                          </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  </div>
                </div>
              </section>
            </>
          ) : currentPage === 'analytics' ? (
            <AnalyticsReview dataRows={dataRows} dark={dark} />
          ) : currentPage === 'stats-centre' ? (
            <StatsByCentre dataRows={dataRows} dark={dark} />
          ) : currentPage === 'stats-team' ? (
            <StatsByTeam dataRows={dataRows} dark={dark} />
          ) : currentPage === 'stats-agent' ? (
            <StatsByAgent dataRows={dataRows} dark={dark} />
          ) : currentPage === 'performance' ? (
            <Performance dataRows={dataRows} dark={dark} />
          ) : null}
        </main>
        </div>
      </div>
    </div>
  )
}
