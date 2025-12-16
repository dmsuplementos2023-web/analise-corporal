'use client'

import { ArrowRight, Zap, Shield, TrendingUp, CheckCircle2, Star, Users, Award, Target, Activity, Brain, Scale } from 'lucide-react'

interface LandingPageProps {
  onStart: () => void
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-12 md:py-20">
        {/* Hero Section */}
        <div className="max-w-5xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6 shadow-lg">
            <Star className="w-4 h-4 fill-current" />
            Tecnologia de IA Avançada
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Descubra Seu{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Percentual de Gordura
            </span>
            {' '}em Minutos
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
            Análise corporal completa com inteligência artificial de última geração
          </p>
          
          <p className="text-lg text-cyan-400 mb-10 font-semibold">
            Mais de 10.000 análises realizadas com 98% de precisão
          </p>
          
          <button
            onClick={onStart}
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white px-10 py-5 rounded-full text-xl font-bold hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 mb-6"
          >
            Descubra Agora a Sua Avaliação Física
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </button>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <span>Resultados em 3 minutos</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <span>100% seguro e privado</span>
            </div>
          </div>
        </div>

        {/* NOVO: Destaque da Importância da Avaliação Física */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="relative bg-gradient-to-br from-orange-500/20 via-red-500/20 to-pink-500/20 backdrop-blur-sm border-2 border-orange-500/40 rounded-3xl p-8 md:p-12 shadow-2xl shadow-orange-500/30 overflow-hidden">
            {/* Efeito de brilho de fundo */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-pink-500/10 animate-pulse"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/50 animate-bounce">
                  <Scale className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Por Que a Avaliação Física é Essencial?
                </h2>
              </div>
              
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-orange-500/30 mb-6">
                <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-4">
                  <span className="text-orange-400 font-bold">O peso na balança não conta toda a história!</span> Duas pessoas com o mesmo peso podem ter composições corporais completamente diferentes.
                </p>
                <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                  Entender sua <span className="text-cyan-400 font-semibold">composição corporal</span> (percentual de gordura, massa magra e massa gorda) é fundamental para:
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 hover:scale-105 transition-transform duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg mb-2">Definir Metas Realistas</h3>
                      <p className="text-gray-300 text-sm">
                        Saber exatamente quanto de gordura você precisa perder ou quanto músculo ganhar para atingir seus objetivos
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:scale-105 transition-transform duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg mb-2">Monitorar Progresso Real</h3>
                      <p className="text-gray-300 text-sm">
                        Acompanhar mudanças na composição corporal, não apenas no peso total da balança
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm border border-green-500/30 rounded-xl p-6 hover:scale-105 transition-transform duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg mb-2">Otimizar Treino e Dieta</h3>
                      <p className="text-gray-300 text-sm">
                        Ajustar calorias e macros baseado na sua composição corporal atual e metabolismo
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm border border-orange-500/30 rounded-xl p-6 hover:scale-105 transition-transform duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg mb-2">Prevenir Saúde</h3>
                      <p className="text-gray-300 text-sm">
                        Identificar riscos de saúde relacionados ao excesso de gordura corporal antes que se tornem problemas
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-500/40 rounded-xl p-6 text-center">
                <p className="text-white text-lg md:text-xl font-bold mb-2">
                  🎯 Não deixe o peso na balança te enganar!
                </p>
                <p className="text-gray-300 text-base">
                  Descubra sua verdadeira composição corporal e tome decisões baseadas em dados reais
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-20">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm border border-cyan-500/20 p-6 rounded-2xl text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              10k+
            </div>
            <div className="text-gray-400 text-sm md:text-base">Análises Realizadas</div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/20 p-6 rounded-2xl text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-2">
              98%
            </div>
            <div className="text-gray-400 text-sm md:text-base">Precisão da IA</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm border border-green-500/20 p-6 rounded-2xl text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-2">
              4.9
            </div>
            <div className="text-gray-400 text-sm md:text-base">Avaliação Média</div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm border border-orange-500/20 p-6 rounded-2xl text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-2">
              3min
            </div>
            <div className="text-gray-400 text-sm md:text-base">Tempo Médio</div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm border border-cyan-500/20 p-8 rounded-2xl hover:shadow-2xl hover:shadow-cyan-500/20 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/50">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              IA Avançada
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Algoritmos de deep learning treinados com milhares de análises corporais para máxima precisão
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/20 p-8 rounded-2xl hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/50">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Privacidade Total
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Suas fotos são processadas localmente e deletadas automaticamente após a análise
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm border border-green-500/20 p-8 rounded-2xl hover:shadow-2xl hover:shadow-green-500/20 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/50">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Resultados Instantâneos
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Análise completa em menos de 3 minutos com relatório detalhado e personalizado
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm border border-orange-500/20 p-8 rounded-2xl hover:shadow-2xl hover:shadow-orange-500/20 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/50">
              <Target className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Plano Personalizado
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Recomendações específicas baseadas em seus objetivos, rotina e características corporais
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 backdrop-blur-sm border border-blue-500/20 p-8 rounded-2xl hover:shadow-2xl hover:shadow-blue-500/20 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/50">
              <Activity className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Métricas Completas
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Percentual de gordura, massa magra, TMB, TDEE e análise detalhada da composição corporal
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-500/10 to-rose-500/10 backdrop-blur-sm border border-pink-500/20 p-8 rounded-2xl hover:shadow-2xl hover:shadow-pink-500/20 hover:scale-105 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-pink-500/50">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Acompanhamento
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Monitore sua evolução ao longo do tempo com gráficos e comparações detalhadas
            </p>
          </div>
        </div>

        {/* What You Get Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            O Que Você Vai Receber
          </h2>
          
          <div className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-1">Percentual de Gordura Preciso</h4>
                  <p className="text-gray-400 text-sm">Calculado por IA com 98% de precisão</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-1">Massa Magra e Gordura</h4>
                  <p className="text-gray-400 text-sm">Composição corporal detalhada em kg</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-1">Taxa Metabólica Basal (TMB)</h4>
                  <p className="text-gray-400 text-sm">Calorias que seu corpo queima em repouso</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-1">Gasto Calórico Total (TDEE)</h4>
                  <p className="text-gray-400 text-sm">Calorias diárias baseadas na sua atividade</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-1">Análise Personalizada</h4>
                  <p className="text-gray-400 text-sm">Interpretação completa dos seus resultados</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-1">Recomendações Práticas</h4>
                  <p className="text-gray-400 text-sm">Dicas personalizadas para atingir seus objetivos</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-6 md:p-10 shadow-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
                <div className="flex -space-x-3">
                  <img
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                    alt="Usuário 1"
                    className="w-14 h-14 rounded-full border-4 border-slate-900 shadow-lg object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                    alt="Usuário 2"
                    className="w-14 h-14 rounded-full border-4 border-slate-900 shadow-lg object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                    alt="Usuário 3"
                    className="w-14 h-14 rounded-full border-4 border-slate-900 shadow-lg object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
                    alt="Usuário 4"
                    className="w-14 h-14 rounded-full border-4 border-slate-900 shadow-lg object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop"
                    alt="Usuário 5"
                    className="w-14 h-14 rounded-full border-4 border-slate-900 shadow-lg object-cover"
                  />
                </div>
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    <Users className="w-5 h-5 text-cyan-400" />
                    <span className="text-white font-bold text-lg md:text-xl">+10.000 pessoas</span>
                  </div>
                  <p className="text-gray-400 text-sm md:text-base">
                    já transformaram seus resultados
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col items-center md:items-end">
                <div className="flex items-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="text-white font-bold text-2xl mb-1">4.9/5.0</div>
                <p className="text-gray-400 text-sm">Baseado em 2.847 avaliações</p>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="max-w-3xl mx-auto text-center mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto Para Descobrir Sua Composição Corporal?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Comece agora sua análise gratuita e receba resultados em 3 minutos
          </p>
          <button
            onClick={onStart}
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white px-12 py-6 rounded-full text-xl font-bold hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
          >
            Iniciar Análise Agora
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  )
}
