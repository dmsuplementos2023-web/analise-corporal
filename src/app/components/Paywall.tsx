'use client'

import { useState } from 'react'
import { Check, Sparkles, TrendingUp, BarChart3, Heart, Lock, Loader2, Star, Gem } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'

interface PaywallProps {
  onPaymentComplete: () => void
}

export default function Paywall({ onPaymentComplete }: PaywallProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<'7days' | 'monthly' | 'quarterly'>('monthly')

  const handlePayment = () => {
    // Chama diretamente a função de conclusão de pagamento
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      onPaymentComplete()
    }, 1000)
  }

  const plans = [
    {
      id: '7days' as const,
      name: 'Plano 7 dias',
      color: 'from-green-500 to-green-600',
      borderColor: 'border-green-500',
      bgColor: 'bg-green-50',
      icon: '🟢',
      price: 'R$ 9,99',
      priceValue: 9.99,
      period: '',
      installments: 'ou 12x de R$ 0,83',
      features: [
        'Acesso completo por 7 dias',
        'Sem compromisso',
        'Cancele quando quiser'
      ],
      badge: null
    },
    {
      id: 'monthly' as const,
      name: 'Plano Mensal',
      color: 'from-blue-500 to-blue-600',
      borderColor: 'border-blue-500',
      bgColor: 'bg-blue-50',
      icon: '🔵',
      price: 'R$ 39,90',
      priceValue: 39.90,
      period: '/ mês',
      installments: 'ou 12x de R$ 3,33',
      features: [
        'Acesso completo por 30 dias',
        'Atualizações contínuas',
        'Acompanhamento da evolução'
      ],
      badge: { text: 'Mais escolhido', icon: Star }
    },
    {
      id: 'quarterly' as const,
      name: 'Plano Trimestral',
      color: 'from-purple-500 to-purple-600',
      borderColor: 'border-purple-500',
      bgColor: 'bg-purple-50',
      icon: '🟣',
      price: 'R$ 97,00',
      priceValue: 97.00,
      period: '',
      installments: 'ou 12x de R$ 8,08',
      features: [
        'Acesso completo por 90 dias',
        'Economia em relação ao plano mensal',
        'Ideal para resultados consistentes'
      ],
      badge: { text: 'Melhor custo-benefício', icon: Gem }
    }
  ]

  const selectedPlanData = plans.find(p => p.id === selectedPlan)!

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <Card className="max-w-4xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-in zoom-in duration-300">
            <Sparkles className="w-4 h-4" />
            Seu resultado está pronto!
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 animate-in slide-in-from-bottom duration-500">
            Veja agora sua análise corporal completa
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-in fade-in duration-700">
            Descubra onde você está e onde pode chegar com dados precisos e personalizados!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* O que você recebe */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 animate-in slide-in-from-left duration-500">
            <h3 className="font-bold text-xl text-gray-900 mb-4">O que você vai receber:</h3>
            <div className="space-y-3">
              {[
                { icon: BarChart3, text: 'Percentual de gordura corporal detalhado' },
                { icon: TrendingUp, text: 'Massa gorda e massa magra em kg' },
                { icon: Heart, text: 'TMB e TDEE personalizados' },
                { icon: Sparkles, text: 'Análise completa e interpretação' },
                { icon: BarChart3, text: 'Gráficos de evolução' },
                { icon: TrendingUp, text: 'Recomendações personalizadas' }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-3 animate-in slide-in-from-left duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="bg-purple-600 rounded-full p-2 flex-shrink-0">
                    <item.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prova Social */}
          <div className="space-y-4 animate-in slide-in-from-right duration-500">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 italic mb-2">
                "Esse app mudou minha forma de acompanhar meu corpo. Valeu cada centavo!"
              </p>
              <p className="font-semibold text-gray-900">— Marina L.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 italic mb-2">
                "Finalmente entendi meu corpo de verdade. Dados precisos que fazem diferença!"
              </p>
              <p className="font-semibold text-gray-900">— Roberto M.</p>
            </div>
          </div>
        </div>

        {/* Escolha de Planos */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
            💳 Escolha seu plano
          </h2>
          
          <div className="grid sm:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                  selectedPlan === plan.id
                    ? `${plan.borderColor} shadow-xl scale-105`
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-lg'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                    <plan.badge.icon className="w-3 h-3" />
                    {plan.badge.text}
                  </div>
                )}
                
                <div className="text-3xl mb-3">{plan.icon}</div>
                
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  {plan.name}
                </h3>
                
                <div className="mb-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && <span className="text-gray-600 text-sm">{plan.period}</span>}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{plan.installments}</p>
                  <p className="text-xs text-green-600 font-semibold mt-1">sem juros</p>
                </div>
                
                <div className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* CTA Principal */}
        <div className={`bg-gradient-to-br ${selectedPlanData.color} rounded-2xl p-8 text-white text-center mb-6 animate-in zoom-in duration-500`}>
          <div className="mb-4">
            <p className="text-white/80 text-sm mb-2">Plano selecionado: {selectedPlanData.name}</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-5xl font-bold">{selectedPlanData.price}</span>
            </div>
            <p className="text-white/90 text-base mt-2 font-semibold">{selectedPlanData.installments}</p>
            <p className="text-white/70 text-sm mt-1">em até 12x sem juros</p>
          </div>

          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            size="lg"
            className="w-full bg-white text-purple-600 hover:bg-gray-100 text-base sm:text-lg py-6 font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 px-4 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="truncate">Processando...</span>
              </span>
            ) : (
              <span className="truncate">👉 Ver meu resultado agora</span>
            )}
          </Button>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm text-white/90">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Pagamento seguro
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              Acesso imediato
            </div>
          </div>
        </div>

        {/* Garantia */}
        <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center animate-in slide-in-from-bottom duration-500">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="bg-green-500 rounded-full p-2">
              <Check className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-green-900 text-lg">Garantia de Satisfação</h4>
          </div>
          <p className="text-green-800">
            Se você não ficar satisfeito com sua análise, devolvemos 100% do seu dinheiro em até 7 dias.
          </p>
        </div>

        {/* Benefícios Extras */}
        <div className="mt-8 grid sm:grid-cols-3 gap-4 text-center">
          {[
            { emoji: '📊', title: 'Análise Detalhada', desc: 'Dados precisos e científicos' },
            { emoji: '📈', title: 'Acompanhamento', desc: 'Histórico de evolução' },
            { emoji: '🎯', title: 'Personalizado', desc: 'Recomendações para você' }
          ].map((item, index) => (
            <div 
              key={index} 
              className="p-4 hover:bg-gray-50 rounded-xl transition-colors duration-300 animate-in zoom-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-3xl mb-2">{item.emoji}</div>
              <p className="font-semibold text-gray-900">{item.title}</p>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
