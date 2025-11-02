"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"

type SettingsTab = "profile" | "account" | "notifications" | "privacy" | "billing" | "help"

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("billing")
  const [currentPlan] = useState("free") // Can be: "free", "starter", "professional", "premium"
  const [showUpgradeOptions, setShowUpgradeOptions] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "Alex Johnson",
    email: "alex.johnson@example.com",
    targetCountry: "japan",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [notifications, setNotifications] = useState({
    email: true,
    marketing: false,
    weeklyReports: true,
    newFeatures: true,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const planDetails = {
    free: {
      name: "Free",
      price: 0,
      features: [
        "3 Chat sessions with Expat AI",
        "3 Free basic role play practices",
        "Basic feedback only"
      ]
    },
    starter: {
      name: "Starter",
      price: 3,
      features: [
        "10 Chat sessions with Expat AI",
        "Unlock 3 premium role play practices",
        "Basic practice report"
      ]
    },
    professional: {
      name: "Professional",
      price: 15,
      features: [
        "30 Chat sessions with Expat AI",
        "Unlock 10 premium role play practices",
        "Comprehensive practice report"
      ]
    },
    premium: {
      name: "Premium",
      price: 20,
      originalPrice: 30,
      features: [
        "50 Chat sessions with Expat AI",
        "Unlock 20+ premium role play practices",
        "Comprehensive practice report + personalized roadmap"
      ]
    }
  }

  const upgradePlans = [
    planDetails.free,
    planDetails.starter,
    planDetails.professional,
    planDetails.premium
  ]

  const currentPlanDetails = planDetails[currentPlan as keyof typeof planDetails]

  const handleUpgradePlan = (planName: string) => {
    console.log(`Upgrading to ${planName}`)
    // Handle upgrade logic here
    setShowUpgradeOptions(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Profile & Settings</h1>
              <p className="text-base text-gray-600 mt-1">Manage your account and preferences</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-2 space-y-1">
              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full text-left rounded-xl px-4 py-3 transition-all ${
                  activeTab === "profile" ? "bg-teal-100 text-teal-800 font-semibold" : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab("account")}
                className={`w-full text-left rounded-xl px-4 py-3 transition-all ${
                  activeTab === "account" ? "bg-teal-100 text-teal-800 font-semibold" : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                Account Settings
              </button>
              <button
                onClick={() => setActiveTab("notifications")}
                className={`w-full text-left rounded-xl px-4 py-3 transition-all ${
                  activeTab === "notifications" ? "bg-teal-100 text-teal-800 font-semibold" : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                Notification Preferences
              </button>
              <button
                onClick={() => setActiveTab("privacy")}
                className={`w-full text-left rounded-xl px-4 py-3 transition-all ${
                  activeTab === "privacy" ? "bg-teal-100 text-teal-800 font-semibold" : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                Privacy & Data
              </button>
              <button
                onClick={() => setActiveTab("billing")}
                className={`w-full text-left rounded-xl px-4 py-3 transition-all ${
                  activeTab === "billing" ? "bg-teal-100 text-teal-800 font-semibold" : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                Billing
              </button>
              <button
                onClick={() => setActiveTab("help")}
                className={`w-full text-left rounded-xl px-4 py-3 transition-all ${
                  activeTab === "help" ? "bg-teal-100 text-teal-800 font-semibold" : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                Help & Support
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Billing Tab */}
            {activeTab === "billing" && (
              <div className="space-y-6">
                {!showUpgradeOptions ? (
                  <>
                    {/* Current Plan Summary */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">Current Plan</h3>
                          <p className="text-sm text-gray-600">You are currently on the {currentPlanDetails.name} plan</p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-gray-900">${currentPlanDetails.price}</div>
                          <p className="text-sm text-gray-600">{currentPlan === "free" ? "forever" : "per month"}</p>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-xl p-6 mb-6">
                        <h4 className="font-semibold text-gray-900 mb-4">Your Plan Includes:</h4>
                        <div className="space-y-3">
                          {currentPlanDetails.features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <svg className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => setShowUpgradeOptions(true)}
                        className="w-full rounded-xl bg-teal-600 text-white px-6 py-4 font-semibold hover:bg-teal-700 transition-colors text-lg"
                      >
                        {currentPlan === "free" ? "Upgrade Plan" : "Change Plan"}
                      </button>
                    </div>

                    {/* Payment Method & Billing History for paid plans */}
                    {currentPlan !== "free" && (
                      <>
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                          <h3 className="text-lg font-bold text-gray-900 mb-6">Payment Method</h3>
                          <div className="flex items-center gap-4 p-5 border-2 border-gray-200 rounded-xl">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                              <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                                <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900">•••• •••• •••• 4242</p>
                              <p className="text-sm text-gray-600">Expires 12/2026</p>
                            </div>
                            <button className="text-teal-600 hover:text-teal-700 font-medium">Edit</button>
                          </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                          <h3 className="text-lg font-bold text-gray-900 mb-6">Billing History</h3>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between py-4 border-b border-gray-200">
                              <div>
                                <p className="font-semibold text-gray-900">{currentPlanDetails.name} Plan</p>
                                <p className="text-sm text-gray-600">October 30, 2025</p>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold text-gray-900">${currentPlanDetails.price}.00</p>
                                <button className="text-sm text-teal-600 hover:text-teal-700">Download</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  /* Upgrade Plan Options */
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">Choose Your Plan</h3>
                        <p className="text-gray-600 mt-1">Select a plan that works best for you</p>
                      </div>
                      <button
                        onClick={() => setShowUpgradeOptions(false)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {upgradePlans.map((plan, index) => {
                        const isCurrentPlan = plan.name.toLowerCase() === currentPlan
                        const isProfessional = plan.name === "Professional"
                        
                        return (
                          <div
                            key={plan.name}
                            className={`rounded-2xl p-6 border-2 transition-all relative ${
                              isProfessional
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : isCurrentPlan
                                ? 'border-gray-300 bg-gray-50'
                                : 'border-gray-200 hover:border-teal-300 hover:shadow-md'
                            }`}
                          >
                            {isProfessional && (
                              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                                  POPULAR
                                </span>
                              </div>
                            )}

                            {isCurrentPlan && (
                              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                <span className="bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                  CURRENT
                                </span>
                              </div>
                            )}

                            <div className="mb-6">
                              <h4 className={`text-xl font-bold mb-2 ${isProfessional ? 'text-white' : 'text-gray-900'}`}>
                                {plan.name}
                              </h4>
                              <div className="flex items-baseline gap-2">
                                <span className={`text-4xl font-bold ${isProfessional ? 'text-white' : 'text-gray-900'}`}>
                                  ${plan.price}
                                </span>
                                {plan.originalPrice && (
                                  <span className="text-gray-400 line-through text-lg">
                                    ${plan.originalPrice}
                                  </span>
                                )}
                              </div>
                              <p className={`text-sm mt-1 ${isProfessional ? 'text-blue-100' : 'text-gray-600'}`}>
                                {plan.price === 0 ? 'forever' : 'per month'}
                              </p>
                            </div>

                            <ul className="space-y-3 mb-8">
                              {plan.features.map((feature, fIndex) => (
                                <li key={fIndex} className="flex items-start gap-2">
                                  <svg
                                    className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                                      isProfessional ? 'text-white' : 'text-teal-600'
                                    }`}
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                  <span className={`text-sm ${isProfessional ? 'text-white' : 'text-gray-700'}`}>
                                    {feature}
                                  </span>
                                </li>
                              ))}
                            </ul>

                            <button
                              onClick={() => handleUpgradePlan(plan.name)}
                              disabled={isCurrentPlan}
                              className={`w-full rounded-xl py-3 font-semibold transition-all ${
                                isCurrentPlan
                                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                  : isProfessional
                                  ? 'bg-white text-blue-600 hover:bg-blue-50'
                                  : 'bg-gray-900 text-white hover:bg-gray-800'
                              }`}
                            >
                              {isCurrentPlan ? 'Current Plan' : 'Upgrade to ' + plan.name}
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Other tabs remain the same... */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <p className="text-gray-600">Profile section content...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}