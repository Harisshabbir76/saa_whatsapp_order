'use client'

import React, { createContext, useState, useContext, useEffect } from 'react'

// Remove TypeScript interfaces if you're using JavaScript
// Or convert to .tsx if you want TypeScript

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      // Only access localStorage after component mounts (client-side)
      const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null
      if (token) {
        // You'll need to implement or import authService
        const userData = await authService.getCurrentUser()
        setUser(userData)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      // Don't call logout during SSR
      if (typeof window !== 'undefined') {
        logout()
      }
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      const { user: userData, accessToken, refreshToken } = await authService.login(email, password)
      
      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', refreshToken)
      setUser(userData)
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const register = async (userData) => {
    try {
      const result = await authService.register(userData)
      return { success: true, data: result }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setUser(null)
    // Use window.location only on client side
    if (typeof window !== 'undefined') {
      window.location.href = '/login'
    }
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading
  }

  // Don't render anything during SSR - wait for client-side hydration
  if (!isClient) {
    return null
  }

  // Show loading state during initial auth check
  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}