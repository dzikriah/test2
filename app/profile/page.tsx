"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

type SettingsTab = "profile" | "security" | "notification" | "billing" | "settings"

// Interface for billing plans
interface BillingPlan {
  name: string
  price: number
  originalPrice?: number
  features: string[]
  buttonClass?: string
  cardClass?: string
  textClass?: string
  popular?: boolean
}

export default function ProfilePage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile")
  const [currentPlan] = useState("free") // "free" akan membuat tombol "Free" menjadi "Current Plan"
  const [showUpgradeOptions, setShowUpgradeOptions] = useState(false)
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly")

  // 1. formData dikosongkan agar bisa diisi user
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cityState: "",
    country: "USA", // Default untuk <select>
    postalCode: "",
    taxId: "",
    companyName: "",
    language: "English", // Default untuk <select>
    bio: "",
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

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const billingPlans: BillingPlan[] = [
    {
      name: "Free",
      price: 0,
      features: [
        "3 Chat sessions with Expat AI",
        "3 Free basic role play practices",
        "Basic feedback only",
      ],
      buttonClass: "bg-gray-200 text-gray-700",
      cardClass: "border-gray-200",
    },
    {
      name: "Starter",
      price: 3,
      features: [
        "10 Chat sessions with Expat AI",
        "Unlock 3 premium role play practices",
        "Basic practice report",
      ],
      buttonClass: "bg-gray-900 text-white hover:bg-gray-800",
      cardClass: "border-gray-200",
    },
    {
      name: "Professional",
      price: 15,
      popular: true,
      features: [
        "30 Chat sessions with Expat AI",
        "Unlock 10 premium role play practices",
        "Comprehensive practice report",
      ],
      buttonClass: "bg-purple-600 text-white hover:bg-purple-700",
      cardClass: "border-purple-600",
      textClass: "text-gray-900",
    },
    {
      name: "Premium",
      price: 20,
      originalPrice: 30,
      features: [
        "50 Chat sessions with Expat AI",
        "Unlock 20+ premium role play practices",
        "Comprehensive practice report + personalized roadmap",
      ],
      buttonClass: "bg-gray-900 text-white hover:bg-gray-800",
      cardClass: "border-gray-200 hover:border-gray-300",
    },
  ]

  const planDetails = {
    free: {
      name: "Free Plan",
      price: 0,
      features: [
        "3 Chat sessions with Expat AI",
        "3 Free basic role play practices",
        "Basic feedback only",
      ],
    },
    starter: {
      name: "Starter Plan",
      price: 3,
      features: [
        "10 Chat sessions with Expat AI",
        "Unlock 3 premium role play practices",
        "Basic practice report",
      ],
    },
    professional: {
      name: "Professional Plan",
      price: 15,
      features: [
        "30 Chat sessions with Expat AI",
        "Unlock 10 premium role play practices",
        "Comprehensive practice report",
      ],
    },
    premium: {
      name: "Premium Plan",
      price: 20,
      originalPrice: 30,
      features: [
        "50 Chat sessions with Expat AI",
        "Unlock 20+ premium role play practices",
        "Comprehensive practice report + personalized roadmap",
      ],
    },
  }

  const currentPlanDetails = planDetails[currentPlan as keyof typeof planDetails]

  const handleUpgradePlan = (planName: string) => {
    console.log(`Upgrading to ${planName}`)
    setShowUpgradeOptions(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header "Profile & Settings" */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-gray-400 hover:text-gray-600"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Profile & Settings
              </h1>
              <p className="text-sm text-gray-600 mt-0.5">
                Manage your account and preferences
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Settings Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3">
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full flex items-center gap-3 text-left rounded-lg px-4 py-3 transition-all ${
                    activeTab === "profile"
                      ? "bg-purple-100 text-purple-800 font-semibold"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  My Profile
                </button>
                <button
                  onClick={() => setActiveTab("security")}
                  className={`w-full flex items-center gap-3 text-left rounded-lg px-4 py-3 transition-all ${
                    activeTab === "security"
                      ? "bg-purple-100 text-purple-800 font-semibold"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  Security
                </button>
                <button
                  onClick={() => setActiveTab("notification")}
                  className={`w-full flex items-center gap-3 text-left rounded-lg px-4 py-3 transition-all ${
                    activeTab === "notification"
                      ? "bg-purple-100 text-purple-800 font-semibold"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                  Notification
                </button>
                <button
                  onClick={() => setActiveTab("billing")}
                  className={`w-full flex items-center gap-3 text-left rounded-lg px-4 py-3 transition-all ${
                    activeTab === "billing"
                      ? "bg-purple-100 text-purple-800 font-semibold"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                  Billing
                </button>
                <button
                  onClick={() => setActiveTab("settings")}
                  className={`w-full flex items-center gap-3 text-left rounded-lg px-4 py-3 transition-all ${
                    activeTab === "settings"
                      ? "bg-purple-100 text-purple-800 font-semibold"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Settings
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Profile Section */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                {/* Heading */}
                <h2 className="text-xl font-bold text-gray-900 mb-8">
                  My Profile
                </h2>

                {/* Avatar Section */}
                <div className="flex items-center gap-5 mb-8 pb-8 border-b border-gray-200">
                  <img
                    className="w-16 h-16 rounded-full object-cover"
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fDE?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=160&q=80" // Placeholder
                    alt="Profile Avatar"
                  />
                  <div>
                    <button className="px-5 py-2 bg-white text-gray-800 font-medium rounded-lg text-sm hover:bg-gray-100 border border-gray-300">
                      Change avatar
                    </button>
                    <button className="ml-3 px-5 py-2 text-gray-500 font-medium rounded-lg text-sm hover:text-gray-700">
                      Remove avatar
                    </button>
                  </div>
                </div>

                {/* Form Fields */}
                <form>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    {/* First Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                    {/* Last Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                    {/* Email Address */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                    {/* City/State */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        City/State
                      </label>
                      <input
                        type="text"
                        name="cityState"
                        value={formData.cityState}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                    {/* Country */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Country
                      </label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      >
                        <option value="USA">USA</option>
                        <option value="Canada">Canada</option>
                        <option value="UK">UK</option>
                      </select>
                    </div>
                    {/* Postal Code */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                    {/* Tax ID */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Tax ID
                      </label>
                      <input
                        type="text"
                        name="taxId"
                        value={formData.taxId}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                    {/* Company Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                    {/* Language */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Language
                      </label>
                      <select
                        name="language"
                        value={formData.language}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      >
                        <option value="English">English</option>
                        <option value="Spanish">Spanish</option>
                      </select>
                    </div>
                    {/* Bio */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Bio
                      </label>
                      <textarea
                        name="bio"
                        rows={5}
                        value={formData.bio}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">
                    Change Password
                  </h3>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Password
                      </label>
                      <input
                        type="password"
                        name="currentPassword"
                        value={formData.currentPassword}
                        onChange={handleInputChange}
                        placeholder="Enter current password"
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        New Password
                      </label>
                      <input
                        type="password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleInputChange}
                        placeholder="Enter new password"
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        Password must be at least 8 characters long
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        placeholder="Confirm new password"
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                  <button className="mt-8 rounded-lg bg-purple-600 text-white px-6 py-2.5 font-medium shadow-sm hover:bg-purple-700 transition-colors">
                    Update Password
                  </button>
                </div>

                <div className="bg-red-50 rounded-lg border-2 border-red-200 p-8">
                  <h3 className="text-lg font-bold text-red-900 mb-2">
                    Danger Zone
                  </h3>
                  <p className="text-sm text-red-700 mb-6">
                    Once you delete your account, there is no going back. Please
                    be certain. All your data, including practice history and
                    progress, will be permanently deleted.
                  </p>
                  <button className="rounded-lg bg-red-600 text-white px-6 py-2.5 font-medium hover:bg-red-700 transition-colors">
                    Delete Account
                  </button>
                </div>
              </div>
            )}

            {/* Notification Preferences */}
            {activeTab === "notification" && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6">
                  Notification Preferences
                </h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-gray-200">
                    <div>
                      <p className="font-semibold text-gray-900">
                        Email Notifications
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Receive email updates about your activity
                      </p>
                    </div>
                    <button
                      onClick={() => handleNotificationToggle("email")}
                      className={`relative w-14 h-7 rounded-full transition-colors ${
                        notifications.email ? "bg-purple-600" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${
                          notifications.email ? "translate-x-7" : ""
                        }`}
                      />
                    </button>
                  </div>
                  <div className="flex items-center justify-between py-4 border-b border-gray-200">
                    <div>
                      <p className="font-semibold text-gray-900">
                        Marketing Emails
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Receive promotional content and special offers
                      </p>
                    </div>
                    <button
                      onClick={() => handleNotificationToggle("marketing")}
                      className={`relative w-14 h-7 rounded-full transition-colors ${
                        notifications.marketing ? "bg-purple-600" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${
                          notifications.marketing ? "translate-x-7" : ""
                        }`}
                      />
                    </button>
                  </div>
                  <div className="flex items-center justify-between py-4 border-b border-gray-200">
                    <div>
                      <p className="font-semibold text-gray-900">
                        Weekly Progress Reports
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Get weekly summaries of your learning progress
                      </p>
                    </div>
                    <button
                      onClick={() => handleNotificationToggle("weeklyReports")}
                      className={`relative w-14 h-7 rounded-full transition-colors ${
                        notifications.weeklyReports
                          ? "bg-purple-600"
                          : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${
                          notifications.weeklyReports ? "translate-x-7" : ""
                        }`}
                      />
                    </button>
                  </div>
                  <div className="flex items-center justify-between py-4">
                    <div>
                      <p className="font-semibold text-gray-900">
                        New Feature Announcements
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Be notified about new features and updates
                      </p>
                    </div>
                    <button
                      onClick={() => handleNotificationToggle("newFeatures")}
                      className={`relative w-14 h-7 rounded-full transition-colors ${
                        notifications.newFeatures
                          ? "bg-purple-600"
                          : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${
                          notifications.newFeatures ? "translate-x-7" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Billing Section */}
            {activeTab === "billing" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Upgrade Plan
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      Fixorla pricing plan are designed to meet your needs as you
                      grow
                    </p>
                  </div>
                  <button
                    onClick={() => console.log("Close")} // Ganti dgn logic 'back' atau 'close'
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Pricing Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {billingPlans.map((plan) => {
                    const isCurrentPlan =
                      plan.name.toLowerCase() === currentPlan
                    const isProfessional = plan.popular

                    return (
                      <div
                        key={plan.name}
                        className={`rounded-lg p-6 border transition-all relative ${
                          isProfessional
                            ? "bg-white border-2 border-purple-600 shadow-md"
                            : "bg-white border border-gray-300"
                        }`}
                      >
                        {/* Badge 'Popular' */}
                        {isProfessional && (
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <span className="inline-flex items-center bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                              ★ Popular
                            </span>
                          </div>
                        )}

                        {/* Plan Header */}
                        <div className="mb-5 mt-2">
                          <h3
                            className={`text-lg font-bold mb-3 ${
                              isProfessional
                                ? "text-gray-900"
                                : "text-gray-900"
                            }`}
                          >
                            {plan.name}
                          </h3>
                          <div className="flex items-baseline gap-1 mb-5">
                            <span
                              className={`text-4xl font-bold ${
                                isProfessional
                                  ? "text-gray-900"
                                  : "text-gray-900"
                              }`}
                            >
                              ${plan.price}
                            </span>
                          </div>
                        </div>

                        {/* CTA Button Logic */}
                        <button
                          onClick={() => {
                            if (!isCurrentPlan) {
                              router.push("/payment")
                            }
                          }}
                          disabled={isCurrentPlan}
                          className={`w-full rounded-lg py-2.5 font-semibold text-sm mb-6 transition-all ${
                            isCurrentPlan
                              ? "bg-gray-200 text-gray-700 cursor-not-allowed"
                              : isProfessional
                              ? "bg-purple-600 text-white hover:bg-purple-700 shadow-sm"
                              : plan.buttonClass
                          }`}
                        >
                          {isCurrentPlan
                            ? "Current Plan"
                            : "Switch to this Plan"}
                        </button>

                        {/* Features */}
                        <div className="border-t border-gray-200 pt-5">
                          <h4 className="text-sm font-semibold text-gray-900 mb-1.5">
                            Features
                          </h4>
                          <p
                            className={`text-sm mb-4 ${
                              isProfessional ? "text-gray-600" : "text-gray-600"
                            }`}
                          >
                            Everything in our {plan.name.toLowerCase()} plan
                            includes
                          </p>
                          <ul className="space-y-3">
                            {plan.features.map((feature, index) => (
                              <li
                                key={index}
                                className="flex items-center gap-2"
                              >
                                <div className="flex-shrink-0">
                                  <svg
                                    className="w-5 h-5 text-purple-600"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                </div>
                                <span
                                  className={`text-sm ${
                                    isProfessional
                                      ? "text-gray-700"
                                      : "text-gray-700"
                                  }`}
                                >
                                  {feature}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Settings (was Help & Support) */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">
                    Help & Support
                  </h3>
                  <div className="space-y-4">
                    <button className="w-full text-left rounded-lg border-2 border-gray-200 p-5 hover:border-purple-500 hover:bg-purple-50 transition-all group">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900 group-hover:text-purple-700">
                            Help Center
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            Browse our comprehensive help articles
                          </p>
                        </div>
                        <svg
                          className="w-6 h-6 text-gray-400 group-hover:text-purple-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </button>
                    <button className="w-full text-left rounded-lg border-2 border-gray-200 p-5 hover:border-purple-500 hover:bg-purple-50 transition-all group">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900 group-hover:text-purple-700">
                            Contact Support
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            Get in touch with our support team
                          </p>
                        </div>
                        <svg
                          className="w-6 h-6 text-gray-400 group-hover:text-purple-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                    </button>
                    <button className="w-full text-left rounded-lg border-2 border-gray-200 p-5 hover:border-purple-500 hover:bg-purple-50 transition-all group">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900 group-hover:text-purple-700">
                            Feature Requests
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            Suggest new features or improvements
                          </p>
                        </div>
                        <svg
                          className="w-6 h-6 text-gray-400 group-hover:text-purple-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                          />
                        </svg>
                      </div>
                    </button>
                    <button className="w-full text-left rounded-lg border-2 border-gray-200 p-5 hover:border-purple-500 hover:bg-purple-50 transition-all group">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900 group-hover:text-purple-700">
                            Report a Bug
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            Let us know if something isn't working
                          </p>
                        </div>
                        <svg
                          className="w-6 h-6 text-gray-400 group-hover:text-purple-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                          />
                        </svg>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-8">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Need immediate help?
                  </h4>
                  <p className="text-sm text-gray-700 mb-6">
                    Our support team is available Monday to Friday, 9AM - 6PM
                    EST. Average response time is under 2 hours.
                  </p>
                  <button className="rounded-lg bg-purple-600 text-white px-6 py-2.5 font-semibold hover:bg-purple-700 transition-colors">
                    Chat with Support
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}