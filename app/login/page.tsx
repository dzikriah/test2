"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"

// --- Navbar Component ---
// (Konsisten dengan halaman Login)
function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          {/* Pastikan path logo ini benar */}
          <Image
            src="/images/logo.png"
            alt="WorkAbroadly"
            width={160}
            height={36}
            className="h-9 w-auto"
          />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link
            href="/"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </Link>
        </nav>
        {/* Tombol "Sign In" karena ini halaman Sign Up */}
        <Button asChild variant="outline">
          <Link href="/signin">Sign In</Link>
        </Button>
      </div>
    </header>
  )
}

// --- Halaman Sign Up Utama ---
// (Berdasarkan desain gambar Login)
export default function SignUpPage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const router = useRouter()

  // Logika validasi dari kode Anda sebelumnya
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required"
    }

    if (!email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (!password) {
      newErrors.password = "Password is required"
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      // Form valid, lanjutkan ke onboarding
      router.push("/onboarding")
    }
  }

  const handleGoogleSignUp = () => {
    // Logika Google Sign Up Anda
    router.push("/onboarding")
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Konten Utama (layout dari gambar Login) */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2">
        {/* Sisi Kiri: Dekoratif (Sama seperti Login) */}
        <div className="relative hidden items-center justify-center bg-blue-50 p-10 md:flex">
          {/* Bentuk blob kuning */}
          <svg
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute z-10 h-auto w-[600px] max-w-full text-yellow-400"
          >
            <path
              fill="currentColor"
              d="M46.7,-60.7C60.2,-51.5,70.6,-38.3,76.5,-22.8C82.4,-7.3,83.9,10.5,77.9,26.1C71.9,41.7,58.4,55.1,43.1,64.2C27.7,73.3,10.5,78.1,-7.1,79.5C-24.7,81,-42.8,79.2,-55.9,69.9C-69,60.6,-77,43.7,-79.8,26.5C-82.6,9.3,-80.2,-8.1,-73.3,-23.5C-66.4,-38.9,-55.1,-52.3,-41.8,-62C-28.5,-71.7,-13.2,-77.8,2.7,-79.4C18.6,-81.1,33.1,-70,46.7,-60.7Z"
              transform="translate(100 100)"
            />
          </svg>

          {/* Gambar Hot Air Balloon */}
          {/* GANTI path 'src' ini dengan path gambar Anda! */}
          <Image
            src="/images/hot-air-balloon.jpg"
            alt="Hot air balloon"
            width={400}
            height={400}
            className="relative z-20 h-[400px] w-[400px] rounded-full object-cover shadow-2xl"
          />
        </div>

        {/* Sisi Kanan: Form Sign Up */}
        <div className="flex w-full items-center justify-center p-8 md:p-12">
          <div className="w-full max-w-md space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Create Your Account
              </h1>
            </div>

            <form onSubmit={handleSignUp} className="space-y-4">
              {/* Field Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your Full Name here"
                  required
                  className={`h-12 rounded-lg ${
                    errors.fullName ? "border-2 border-red-500" : ""
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Field Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your Email here"
                  required
                  className={`h-12 rounded-lg ${
                    errors.email ? "border-2 border-red-500" : ""
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              {/* Field Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your Password here (min. 8 characters)"
                  required
                  className={`h-12 rounded-lg ${
                    errors.password ? "border-2 border-red-500" : ""
                  }`}
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.password}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full h-12 rounded-lg bg-black font-semibold text-white hover:bg-gray-800"
              >
                Create Account
              </Button>
            </form>

            <div className="text-center text-sm">
              <p className="text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href="/signin" // Link ke halaman sign in
                  className="font-medium text-primary hover:underline"
                >
                  Sign-in
                </Link>
              </p>
            </div>

            {/* Pemisah "- OR -" */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  - OR -
                </span>
              </div>
            </div>

            {/* Tombol Google */}
            <Button
              onClick={handleGoogleSignUp}
              variant="outline"
              className="w-full h-12 rounded-lg flex items-center justify-center gap-2"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.8 10.2273C19.8 9.51819 19.7364 8.83637 19.6182 8.18182H10V12.05H15.4818C15.2273 13.3 14.5091 14.3591 13.4364 15.0682V17.5773H16.7364C18.7091 15.7682 19.8 13.2318 19.8 10.2273Z"
                  fill="#4285F4"
                />
                <path
                  d="M10 20C12.7 20 14.9636 19.1045 16.7364 17.5773L13.4364 15.0682C12.5182 15.6682 11.3455 16.0227 10 16.0227C7.39545 16.0227 5.19091 14.2 4.40455 11.8H0.990909V14.3909C2.75455 17.8909 6.11364 20 10 20Z"
                  fill="#34A853"
                />
                <path
                  d="M4.40455 11.8C4.18182 11.2 4.05455 10.5545 4.05455 9.88636C4.05455 9.21818 4.18182 8.57273 4.40455 7.97273V5.38182H0.990909C0.359091 6.64545 0 8.07273 0 9.88636C0 11.7 0.359091 13.1273 0.990909 14.3909L4.40455 11.8Z"
                  fill="#FBBC05"
                />
                <path
                  d="M10 3.75C11.4682 3.75 12.7864 4.25909 13.8227 5.24091L16.7364 2.32727C14.9591 0.613636 12.6955 -0.25 10 -0.25C6.11364 -0.25 2.75455 1.85909 0.990909 5.38182L4.40455 7.97273C5.19091 5.55 7.39545 3.75 10 3.75Z"
                  fill="#EA4335"
                />
              </svg>
              Sign up with Google
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}