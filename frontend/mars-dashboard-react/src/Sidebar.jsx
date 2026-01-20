import React from 'react'
import { FiBarChart2, FiTrendingUp, FiActivity, FiUsers, FiTarget, FiUserCheck, FiUser } from 'react-icons/fi'

const Sidebar = ({ dark, currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FiBarChart2 },
    { id: 'stats-centre', label: 'Stats by Centre', icon: FiTarget },
    { id: 'stats-team', label: 'Stats by Team', icon: FiUserCheck },
    { id: 'stats-agent', label: 'Stats by Agent', icon: FiUser },
    { id: 'analytics', label: 'Analytics', icon: FiTrendingUp },
    { id: 'performance', label: 'Performance', icon: FiActivity }
  ]

  return (
    <div className={`w-64 h-full transition-all duration-300 ${
      dark 
        ? 'bg-gradient-to-b from-[#1a1a2e]/95 to-[#111113]/95 border-r border-[#32C9B5]/20' 
        : 'bg-gradient-to-b from-white/95 to-[#f8fafc]/95 border-r border-[#32C9B5]/20'
    } backdrop-blur-lg`}>
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${
            dark ? 'from-[#32C9B5] to-[#2ba393]' : 'from-[#32C9B5] to-[#26a896]'
          } flex items-center justify-center shadow-lg`}>
            <FiBarChart2 className="h-6 w-6 text-white" />
          </div>
          <h1 className={`text-xl font-bold ${
            dark ? 'text-[#32C9B5]' : 'text-[#111113]'
          }`}>
            Mars BPO
          </h1>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  isActive
                    ? dark
                      ? 'bg-gradient-to-r from-[#32C9B5]/20 to-[#2ba393]/20 border border-[#32C9B5]/40 shadow-lg shadow-[#32C9B5]/20'
                      : 'bg-gradient-to-r from-[#32C9B5]/15 to-[#26a896]/15 border border-[#32C9B5]/30 shadow-lg shadow-[#32C9B5]/15'
                    : dark
                      ? 'hover:bg-[#5BAEA6]/20 border border-transparent'
                      : 'hover:bg-[#5BAEA6]/18 border border-transparent'
                }`}
              >
                <Icon className={`h-5 w-5 ${
                  isActive
                    ? 'text-[#32C9B5]'
                    : dark
                      ? 'text-[#32C9B5]/70'
                      : 'text-[#111113]/70'
                }`} />
                <span className={`font-medium ${
                  isActive
                    ? 'text-[#32C9B5]'
                    : dark
                      ? 'text-[#cbd5e1]'
                      : 'text-[#475569]'
                }`}>
                  {item.label}
                </span>
              </button>
            )
          })}
        </nav>

        <div className="mt-8 p-4 rounded-xl bg-gradient-to-br ${
          dark 
            ? 'from-[#32C9B5]/10 to-[#2ba393]/5 border border-[#32C9B5]/20' 
            : 'from-[#32C9B5]/8 to-[#26a896]/4 border border-[#32C9B5]/15'
        }">
          <div className="flex items-center space-x-2 mb-2">
            <FiActivity className={`h-4 w-4 ${
              dark ? 'text-[#32C9B5]' : 'text-[#111113]'
            }`} />
            <span className={`text-sm font-semibold ${
              dark ? 'text-[#32C9B5]' : 'text-[#111113]'
            }`}>
              Live Status
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className={`text-xs ${
              dark ? 'text-[#cbd5e1]' : 'text-[#475569]'
            }`}>
              System Active
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
