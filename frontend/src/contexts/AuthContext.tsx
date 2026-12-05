import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User } from '../types'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  loginWithGoogle: () => Promise<void>
  adminLogin: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  updateProfile: (data: Partial<User>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo users for STAGE 1 (will be replaced by real auth)
const DEMO_ADMIN: User = {
  id: 'admin-1',
  name: 'Admin User',
  email: 'admin@inventory.com',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  createdAt: new Date().toISOString(),
}

const DEMO_USER: User = {
  id: 'user-1',
  name: 'John Doe',
  email: 'user@example.com',
  role: 'user',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  createdAt: new Date().toISOString(),
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check localStorage for existing session (demo)
    const stored = localStorage.getItem('auth_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('auth_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Demo login - will be replaced with real API
    await new Promise(r => setTimeout(r, 800))
    if (email === 'user@example.com' && password === 'password123') {
      setUser(DEMO_USER)
      localStorage.setItem('auth_user', JSON.stringify(DEMO_USER))
    } else {
      throw new Error('Invalid email or password')
    }
  }

  const adminLogin = async (email: string, password: string) => {
    await new Promise(r => setTimeout(r, 800))
    if (email === 'admin@inventory.com' && password === 'admin123') {
      setUser(DEMO_ADMIN)
      localStorage.setItem('auth_user', JSON.stringify(DEMO_ADMIN))
    } else {
      throw new Error('Invalid admin credentials')
    }
  }

  const loginWithGoogle = async () => {
    // Placeholder - will implement real Google OAuth in Stage 3
    await new Promise(r => setTimeout(r, 1000))
    setUser(DEMO_USER)
    localStorage.setItem('auth_user', JSON.stringify(DEMO_USER))
  }

  const register = async (name: string, email: string, password: string) => {
    await new Promise(r => setTimeout(r, 800))
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role: 'user',
      createdAt: new Date().toISOString(),
    }
    setUser(newUser)
    localStorage.setItem('auth_user', JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')
  }

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return
    const updated = { ...user, ...data }
    setUser(updated)
    localStorage.setItem('auth_user', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      loginWithGoogle,
      adminLogin,
      register,
      logout,
      updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
