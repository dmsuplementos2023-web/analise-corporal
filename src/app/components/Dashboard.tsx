'use client'

import { useState, useEffect } from 'react'
import { Activity, TrendingUp, Zap, Users, Star, ChevronRight, Menu, X, LogOut, User, Camera, BarChart3, Target } from 'lucide-react'

interface DashboardProps {
  onStartAnalysis: () => void
  onViewResults: () => void
  isLoggedIn: boolean
  onLogout: () => void
}

export default function Dashboard({ onStartAnalysis, onViewResults, isLoggedIn, onLogout }: DashboardProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const stats = [
    { label: 'Usuários Ativos', value: '12.5K+', icon: Users, color: 'from-purple-500 to-pink-500' },
    { label: 'Análises Realizadas', value: '45K+', icon: Activity, color: 'from-cyan-500 to-blue-500' },
    { label: 'Taxa de Sucesso', value: '94%', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
    { label: 'Média de Perda', value: '8.2kg', icon: Zap, color: 'from-orange-500 to-red-500' },
  ]

  const testimonials = [
    {
      name: 'Mariana Silva',
      age: 32,
      result: 'Perdeu 12kg em 3 meses',
      image: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/08015347-b630-421e-bcf1-1579e83eafb9.png',
      quote: 'O MounjaroFit me ajudou a entender meu corpo de verdade. Com as canetas e o acompanhamento do app, consegui resultados que nunca imaginei!',
      rating: 5
    },
    {
      name: 'Ana Paula Costa',
      age: 28,
      result: 'Perdeu 15kg em 4 meses',
      image: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/12986ea0-dd09-4a6e-893f-b792c65b2ee5.png',
      quote: 'Finalmente encontrei algo que funciona! A análise detalhada me mostrou exatamente o que eu precisava mudar.',
      rating: 5
    },
    {
      name: 'Juliana Mendes',
      age: 35,
      result: 'Perdeu 10kg em 2 meses',
      image: 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/d63f16e7-04b0-4e34-ad50-5354c5a44f9e.png',
      quote: 'As canetas emagrecedoras + MounjaroFit = combinação perfeita! Minha vida mudou completamente.',
      rating: 5
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white font-inter">
      {/* Header/Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#A500FF] to-purple-600 flex items-center justify-center">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                MounjaroFit
              </span>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Dashboard
              </a>
              <a href="#resultados" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Resultados
              </a>
              <a href="#depoimentos" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Depoimentos
              </a>
              {isLoggedIn && (
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                    <User className="w-4 h-4" />
                    <span>Perfil</span>
                  </button>
                  <button 
                    onClick={onLogout}
                    className="flex items-center space-x-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sair</span>
                  </button>
                </div>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#0D0D0D] border-t border-white/5">
            <div className="px-4 py-4 space-y-3">
              <a href="#dashboard" className="block py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Dashboard
              </a>
              <a href="#resultados" className="block py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Resultados
              </a>
              <a href="#depoimentos" className="block py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Depoimentos
              </a>
              {isLoggedIn && (
                <>
                  <button className="flex items-center space-x-2 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors w-full">
                    <User className="w-4 h-4" />
                    <span>Perfil</span>
                  </button>
                  <button 
                    onClick={onLogout}
                    className="flex items-center space-x-2 py-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors w-full"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sair</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#A500FF]/10 border border-[#A500FF]/20 rounded-full mb-6 animate-pulse">
              <Zap className="w-4 h-4 text-[#A500FF]" />
              <span className="text-sm font-medium text-[#A500FF]">Tecnologia de Ponta em Análise Corporal</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              O App de Quem Usa
              <span className="block bg-gradient-to-r from-[#A500FF] via-purple-400 to-pink-500 bg-clip-text text-transparent">
                Canetas Para Emagrecer
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Com MounjaroFit, veja quanto você tem de gordura corporal e massa magra e saiba exatamente o que incluir na sua alimentação para maximizar resultados com as canetas emagrecedoras
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={onStartAnalysis}
                className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#A500FF] to-purple-600 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Camera className="w-5 h-5" />
                <span>Iniciar Análise Agora</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="dashboard" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-[#A500FF]/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="group relative p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-[#A500FF]/50 transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className="relative">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="resultados" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Análise Completa e Personalizada
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Tecnologia de ponta para entender seu corpo e potencializar seus resultados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Activity,
                title: 'Percentual de Gordura',
                description: 'Análise precisa da sua composição corporal com IA avançada',
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                icon: TrendingUp,
                title: 'TMB e TDEE',
                description: 'Descubra seu gasto calórico diário e otimize sua dieta',
                gradient: 'from-cyan-500 to-blue-500'
              },
              {
                icon: Target,
                title: 'Recomendações Personalizadas',
                description: 'Dicas práticas de nutrição e exercícios para seu objetivo',
                gradient: 'from-green-500 to-emerald-500'
              },
              {
                icon: Zap,
                title: 'Resultados Rápidos',
                description: 'Análise completa em menos de 2 minutos',
                gradient: 'from-orange-500 to-red-500'
              },
              {
                icon: BarChart3,
                title: 'Acompanhamento Visual',
                description: 'Gráficos interativos para visualizar seu progresso',
                gradient: 'from-indigo-500 to-purple-500'
              },
              {
                icon: Users,
                title: 'Comunidade Ativa',
                description: 'Conecte-se com pessoas que compartilham seus objetivos',
                gradient: 'from-pink-500 to-rose-500'
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-[#A500FF]/50 transition-all duration-300 hover:scale-105"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#A500FF]/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Histórias de Sucesso
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Veja como o MounjaroFit transformou a vida de milhares de pessoas
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <img 
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-32 h-32 rounded-2xl object-cover border-4 border-[#A500FF]/30"
                  />
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-1 mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#A500FF] text-[#A500FF]" />
                    ))}
                  </div>
                  
                  <p className="text-lg text-gray-300 mb-6 italic leading-relaxed">
                    "{testimonials[currentTestimonial].quote}"
                  </p>
                  
                  <div>
                    <div className="font-bold text-xl mb-1">{testimonials[currentTestimonial].name}</div>
                    <div className="text-gray-400 text-sm mb-2">{testimonials[currentTestimonial].age} anos</div>
                    <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#A500FF] to-purple-600 rounded-full text-sm font-semibold">
                      {testimonials[currentTestimonial].result}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Indicators */}
            <div className="flex items-center justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'w-8 bg-[#A500FF]' 
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 bg-gradient-to-br from-[#A500FF]/20 to-purple-600/20 backdrop-blur-xl rounded-3xl border border-[#A500FF]/30">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Pronto para transformar seu corpo?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Junte-se a milhares de pessoas que já descobriram o poder da análise inteligente
            </p>
            <button 
              onClick={onStartAnalysis}
              className="group px-10 py-5 bg-gradient-to-r from-[#A500FF] to-purple-600 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 inline-flex items-center space-x-3"
            >
              <span>Começar Agora</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#A500FF] to-purple-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">MounjaroFit</span>
            </div>
            
            <div className="text-sm text-gray-400 text-center md:text-left">
              © 2024 MounjaroFit. Todos os direitos reservados.
            </div>
            
            <div className="flex items-center space-x-6">
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Termos</a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Suporte</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
