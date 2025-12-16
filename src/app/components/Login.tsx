'use client'

import { useState } from 'react'
import { Mail, Lock, ArrowRight, Eye, EyeOff, User } from 'lucide-react'
import { toast } from 'sonner'

interface LoginProps {
  onLoginSuccess: () => void
  onBack: () => void
}

// Simulação de banco de dados de usuários (em produção, usar API real)
const USERS_DB_KEY = 'registered_users'

const getRegisteredUsers = () => {
  if (typeof window === 'undefined') return []
  const users = localStorage.getItem(USERS_DB_KEY)
  return users ? JSON.parse(users) : []
}

const saveUser = (email: string, password: string, name: string) => {
  const users = getRegisteredUsers()
  users.push({ email, password, name })
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users))
}

const validateCredentials = (email: string, password: string) => {
  const users = getRegisteredUsers()
  return users.find((u: any) => u.email === email && u.password === password)
}

export default function Login({ onLoginSuccess, onBack }: LoginProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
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

    // Simular autenticação com validação real
    setTimeout(() => {
      if (isLogin) {
        // LOGIN - Validar credenciais
        const user = validateCredentials(formData.email, formData.password)
        
        if (user) {
          toast.success('Login realizado com sucesso!')
          
          // Salvar sessão do usuário
          localStorage.setItem('user', JSON.stringify({
            name: user.name,
            email: user.email,
            loggedIn: true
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
        saveUser(formData.email, formData.password, formData.name)
        toast.success('Conta criada com sucesso!')
        
        // Fazer login automático após cadastro
        localStorage.setItem('user', JSON.stringify({
          name: formData.name,
          email: formData.email,
          loggedIn: true
        }))
        
        setIsLoading(false)
        onLoginSuccess()
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            {isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta'}
          </h1>
          <p className="text-gray-300 text-lg">
            {isLogin 
              ? 'Entre para continuar sua análise corporal' 
              : 'Cadastre-se para começar sua jornada'}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 shadow-2xl">
          
          <form onSubmit={handleSubmit} className="space-y-6">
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
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processando...
                </>
              ) : (
                <>
                  {isLogin ? 'Entrar' : 'Criar Conta'}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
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

          {/* Voltar */}
          <div className="mt-4 text-center">
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              ← Voltar para página inicial
            </button>
          </div>
        </div>

        {/* Info de Segurança */}
        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            🔒 Seus dados estão seguros e protegidos
          </p>
        </div>
      </div>
    </div>
  )
}
