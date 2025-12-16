'use client'

import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, User, ArrowRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'

interface SocialLoginProps {
  onLoginSuccess: () => void
}

// Simulação de banco de dados de usuários
const USERS_DB_KEY = 'registered_users'

const getRegisteredUsers = () => {
  if (typeof window === 'undefined') return []
  const users = localStorage.getItem(USERS_DB_KEY)
  return users ? JSON.parse(users) : []
}

const saveUser = (email: string, password: string, name: string, provider?: string) => {
  const users = getRegisteredUsers()
  users.push({ email, password, name, provider: provider || 'email' })
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users))
}

const validateCredentials = (email: string, password: string) => {
  const users = getRegisteredUsers()
  return users.find((u: any) => u.email === email && u.password === password)
}

export default function SocialLogin({ onLoginSuccess }: SocialLoginProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  // Login com Apple - Redireciona para página de login da Apple
  const handleAppleLogin = () => {
    toast.info('🍎 Redirecionando para Apple...', { duration: 2000 })
    
    // URL de autenticação da Apple (Sign in with Apple)
    const appleAuthUrl = 'https://appleid.apple.com/auth/authorize'
    const clientId = 'YOUR_APPLE_CLIENT_ID' // Substituir pela sua configuração
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback/apple')
    const state = Math.random().toString(36).substring(7)
    
    // Redireciona para a página de login da Apple
    window.location.href = `${appleAuthUrl}?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&state=${state}&scope=name email`
  }

  // Login com Facebook - Redireciona para página de login do Facebook
  const handleFacebookLogin = () => {
    toast.info('📘 Redirecionando para Facebook...', { duration: 2000 })
    
    // URL de autenticação do Facebook
    const facebookAuthUrl = 'https://www.facebook.com/v18.0/dialog/oauth'
    const clientId = 'YOUR_FACEBOOK_APP_ID' // Substituir pela sua configuração
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback/facebook')
    const state = Math.random().toString(36).substring(7)
    
    // Redireciona para a página de login do Facebook
    window.location.href = `${facebookAuthUrl}?client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}&scope=email,public_profile`
  }

  // Login com Google - Redireciona para página de login do Google
  const handleGoogleLogin = () => {
    toast.info('🔍 Redirecionando para Google...', { duration: 2000 })
    
    // URL de autenticação do Google
    const googleAuthUrl = 'https://accounts.google.com/o/oauth2/v2/auth'
    const clientId = 'YOUR_GOOGLE_CLIENT_ID' // Substituir pela sua configuração
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback/google')
    const state = Math.random().toString(36).substring(7)
    
    // Redireciona para a página de login do Google
    window.location.href = `${googleAuthUrl}?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=openid email profile&state=${state}`
  }

  // Login com E-mail
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Validações
    if (!isLogin && !formData.name.trim()) {
      toast.error('Por favor, insira seu nome')
      setIsLoading(false)
      return
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      toast.error('Por favor, insira um e-mail válido')
      setIsLoading(false)
      return
    }

    if (!formData.password || formData.password.length < 6) {
      toast.error('A senha deve ter no mínimo 6 caracteres')
      setIsLoading(false)
      return
    }

    setTimeout(() => {
      if (isLogin) {
        // LOGIN - Validar credenciais
        const user = validateCredentials(formData.email, formData.password)
        
        if (user) {
          toast.success('✅ Login realizado com sucesso!')
          
          localStorage.setItem('user', JSON.stringify({
            name: user.name,
            email: user.email,
            loggedIn: true,
            provider: 'email'
          }))
          
          setIsLoading(false)
          onLoginSuccess()
        } else {
          toast.error('E-mail ou senha incorretos')
          setIsLoading(false)
        }
      } else {
        // CADASTRO - Verificar se e-mail já existe
        const users = getRegisteredUsers()
        const emailExists = users.some((u: any) => u.email === formData.email)
        
        if (emailExists) {
          toast.error('Este e-mail já está cadastrado')
          setIsLoading(false)
          return
        }
        
        // Salvar novo usuário
        saveUser(formData.email, formData.password, formData.name, 'email')
        toast.success('✅ Conta criada com sucesso!')
        
        // Fazer login automático após cadastro
        localStorage.setItem('user', JSON.stringify({
          name: formData.name,
          email: formData.email,
          loggedIn: true,
          provider: 'email'
        }))
        
        setIsLoading(false)
        onLoginSuccess()
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-12">
      <Card className="max-w-md w-full p-8 shadow-2xl bg-gradient-to-br from-slate-800/50 to-purple-900/30 backdrop-blur-sm border border-purple-500/20">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">
            {isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta'}
          </h1>
          <p className="text-gray-300 text-lg">
            {isLogin 
              ? 'Entre para ver sua análise corporal completa' 
              : 'Cadastre-se para acessar seus resultados'}
          </p>
        </div>

        {/* Botões de Login Social */}
        <div className="space-y-3 mb-6">
          {/* Login com Apple */}
          <Button
            onClick={handleAppleLogin}
            disabled={isLoading}
            className="w-full bg-black hover:bg-gray-900 text-white py-6 rounded-xl font-semibold text-base transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
            Continuar com Apple
          </Button>

          {/* Login com Facebook */}
          <Button
            onClick={handleFacebookLogin}
            disabled={isLoading}
            className="w-full bg-[#1877F2] hover:bg-[#166FE5] text-white py-6 rounded-xl font-semibold text-base transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Continuar com Facebook
          </Button>

          {/* Login com Google */}
          <Button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full bg-white hover:bg-gray-100 text-gray-900 py-6 rounded-xl font-semibold text-base transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-3 border-2 border-gray-200"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continuar com Google
          </Button>
        </div>

        {/* Divisor */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-600"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-slate-800/50 text-gray-400 font-medium">ou continue com e-mail</span>
          </div>
        </div>

        {/* Formulário de E-mail */}
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          {/* Nome (apenas no cadastro) */}
          {!isLogin && (
            <div>
              <label htmlFor="name" className="block text-white font-semibold mb-2">
                Nome Completo
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Seu nome"
                  className="w-full bg-slate-900/50 border border-purple-500/30 rounded-xl px-12 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-white font-semibold mb-2">
              E-mail
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
                className="w-full bg-slate-900/50 border border-purple-500/30 rounded-xl px-12 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                required
              />
            </div>
          </div>

          {/* Senha */}
          <div>
            <label htmlFor="password" className="block text-white font-semibold mb-2">
              Senha
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Mínimo 6 caracteres"
                className="w-full bg-slate-900/50 border border-purple-500/30 rounded-xl px-12 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Botão Submit */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                {isLogin ? 'Entrar' : 'Criar Conta'}
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </Button>
        </form>

        {/* Toggle Login/Cadastro */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
          >
            {isLogin 
              ? 'Não tem uma conta? Cadastre-se' 
              : 'Já tem uma conta? Faça login'}
          </button>
        </div>

        {/* Info de Segurança */}
        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            🔒 Seus dados estão seguros e protegidos
          </p>
        </div>
      </Card>
    </div>
  )
}
