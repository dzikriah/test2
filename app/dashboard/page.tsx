"use client"

import { useState } from "react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Sidebar - Fixed */}
      <aside className="hidden md:flex md:w-64 bg-white border-r border-gray-200 flex-col fixed left-0 top-0 bottom-0">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">💬</span>
            </div>
            <div>
              <div className="font-bold text-gray-900">ChatMate</div>
              <div className="text-xs text-gray-500">AI Assistant</div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <a
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg px-3 py-2 bg-gray-100 text-gray-900 font-medium"
          >
            <span className="text-gray-600">🏠</span>
            <span>Dashboard</span>
          </a>
          <a
            href="/role-play"
            className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-700 transition-colors"
          >
            <span className="text-gray-600">🎭</span>
            <span>Role-Play Culture Practice</span>
          </a>
          <a
            href="/career-coach"
            className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-700 transition-colors"
          >
            <span className="text-gray-600">🤖</span>
            <span>AI Expat Chat Bot</span>
          </a>
          <a
            href="/activity"
            className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-700 transition-colors"
          >
            <span className="text-gray-600">🔄</span>
            <span>Activity History</span>
          </a>
          <a
            href="/settings"
            className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-700 transition-colors"
          >
            <span className="text-gray-600">⚙️</span>
            <span>Settings</span>
          </a>
        </nav>

        {/* Logout - Bottom */}
        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-700 transition-colors w-full">
            <span className="text-gray-600">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">Welcome back! Choose your AI assistant</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-50 border border-amber-200">
                <span className="text-lg">🪙</span>
                <div>
                  <div className="text-xs text-gray-600">Credits</div>
                  <div className="text-lg font-bold text-gray-900">1,250</div>
                </div>
              </div>
              <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer group">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" 
                    alt="Sarah Johnson"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-100 group-hover:ring-purple-200 transition-all"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Sarah Johnson</div>
                  <div className="text-xs text-gray-500">Premium Member</div>
                </div>
                <svg className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Main Feature Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Role-Play Culture Practice */}
            <Link href="/role-play" className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all group cursor-pointer block">
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">🎭</span>
                </div>
                <svg className="w-6 h-6 text-gray-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Role-Play Culture Practice</h3>
              <p className="text-sm text-gray-600 mb-4">
                Practice cultural scenarios through interactive role-playing with AI characters from different backgrounds.
              </p>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-purple-50 text-purple-600 text-xs font-medium rounded-full">Interactive</span>
                <span className="px-3 py-1 bg-pink-50 text-pink-600 text-xs font-medium rounded-full">Cultural</span>
              </div>
            </Link>

            {/* AI Expat Chat Bot */}
            <Link href="/career-coach" className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all group cursor-pointer block">
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">🤖</span>
                </div>
                <svg className="w-6 h-6 text-gray-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Expat Chat Bot</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get instant help with expat life challenges, visa questions, and local adaptation advice.
              </p>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">24/7 Support</span>
                <span className="px-3 py-1 bg-teal-50 text-teal-600 text-xs font-medium rounded-full">Expert</span>
              </div>
            </Link>
          </div>

          {/* Recent Activity Section */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
              <a href="/activity" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</a>
            </div>

            <div className="space-y-3">
              {/* Activity Item 1 - Highlighted */}
              <div className="p-4 rounded-xl border-2 border-blue-500 bg-blue-50/30">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">🎭</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 mb-0.5">Completed Japanese Business Meeting scenario</h3>
                    <p className="text-xs text-gray-500">2 hours ago • Role-Play Practice</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-sm font-bold text-green-600">+50 XP</span>
                  </div>
                </div>
              </div>

              {/* Activity Item 2 */}
              <div className="p-4 rounded-xl bg-gray-50">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">🤖</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 mb-0.5">Asked about visa renewal process</h3>
                    <p className="text-xs text-gray-500">5 hours ago • AI Expat Chat</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-sm font-bold text-blue-600">Helpful</span>
                  </div>
                </div>
              </div>

              {/* Activity Item 3 */}
              <div className="p-4 rounded-xl bg-gray-50">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">🎓</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 mb-0.5">Earned Cultural Ambassador badge</h3>
                    <p className="text-xs text-gray-500">1 day ago • Achievement</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-sm font-bold text-amber-600">Badge</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Sessions */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">📊</span>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Total Sessions</div>
                  <div className="text-2xl font-bold text-gray-900">127</div>
                </div>
              </div>
            </div>

            {/* Hours Practiced */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">⏱️</span>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Hours Practiced</div>
                  <div className="text-2xl font-bold text-gray-900">45.5</div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🏆</span>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Achievements</div>
                  <div className="text-2xl font-bold text-gray-900">12</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}