'use client'

import { useEffect, useState } from 'react'
import { Heart, Brain, Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { UserData } from '../page'

interface ConnectionScreenProps {
  userData: UserData
  stepNumber: number
  onContinue: () => void
}

export default function ConnectionScreen({ userData, stepNumber, onContinue }: ConnectionScreenProps) {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    setTimeout(() => setShowContent(true), 300)
  }, [])

  const getStepSummary = () => {
    switch (stepNumber) {
      case 1:
        return getStep1Summary()
      case 2:
        return getStep2Summary()
      case 3:
        return getStep3Summary()
      case 4:
        return getStep4Summary()
      default:
        return { emotional: '', rational: '', color: 'purple' }
    }
  }

  const getStep1Summary = () => {
    const { bodyFeeling, effortReflection, mainConcern, mainConcernOther } = userData

    let emotional = ''
    let rational = ''

    // Resumo emocional baseado no sentimento corporal
    if (bodyFeeling === 'insatisfeito') {
      emotional = 'Entendemos que você está passando por um momento de insatisfação com seu corpo. Isso é completamente normal e o primeiro passo para a transformação é reconhecer onde estamos.'
    } else if (bodyFeeling === 'motivado') {
      emotional = 'Sua motivação é inspiradora! Esse é o combustível perfeito para alcançar resultados incríveis. Vamos canalizar essa energia positiva.'
    } else if (bodyFeeling === 'preocupado') {
      emotional = 'Sua preocupação mostra o quanto você se importa com sua saúde. Vamos transformar essa preocupação em ação concreta e resultados reais.'
    } else if (bodyFeeling === 'poderia-melhorar') {
      emotional = 'Reconhecer que sempre podemos melhorar é sinal de maturidade. Vamos descobrir juntos como potencializar seus resultados.'
    } else {
      emotional = 'Sua honestidade em avaliar seu momento atual é fundamental. Vamos construir um caminho claro a partir daqui.'
    }

    // Resumo racional baseado nas respostas
    const concernText = mainConcern === 'outro' ? mainConcernOther : 
                       mainConcern === 'gordura-abdominal' ? 'gordura abdominal' :
                       mainConcern === 'falta-definicao' ? 'falta de definição' :
                       mainConcern === 'peso' ? 'peso' : 'falta de constância'

    const effortText = effortReflection === 'sim' ? 'seus esforços estão sendo refletidos' :
                      effortReflection === 'nao' ? 'você sente que seus esforços não estão sendo refletidos como gostaria' :
                      'você percebe resultados parciais'

    rational = `Identificamos que sua principal preocupação é ${concernText}, e ${effortText}. Com base nisso, vamos criar uma análise personalizada que considera exatamente o que você precisa para alcançar seus objetivos.`

    return { emotional, rational, color: 'purple' }
  }

  const getStep2Summary = () => {
    const { practicesActivity, activityType, weeklyFrequency, intensity, dailyMovement } = userData

    let emotional = ''
    let rational = ''

    if (practicesActivity) {
      const activityName = activityType === 'musculacao' ? 'musculação' :
                          activityType === 'cardio' ? 'cardio' :
                          activityType === 'funcional' ? 'treino funcional' :
                          activityType === 'esportes' ? 'esportes' : 'treino misto'

      emotional = `Parabéns por manter uma rotina de ${activityName}! Sua dedicação aos exercícios é um diferencial importante que vai potencializar seus resultados com as canetas emagrecedoras.`

      const freqText = weeklyFrequency === '1-2' ? '1-2 vezes' :
                      weeklyFrequency === '3-4' ? '3-4 vezes' :
                      weeklyFrequency === '5-6' ? '5-6 vezes' : '7 vezes'

      const intensityText = intensity === 'leve' ? 'leve' :
                           intensity === 'moderada' ? 'moderada' :
                           intensity === 'intensa' ? 'intensa' : 'muito intensa'

      rational = `Com uma frequência de ${freqText} por semana e intensidade ${intensityText}, conseguimos calcular com precisão seu gasto calórico diário (TDEE). Isso nos permite criar recomendações nutricionais exatas para maximizar a perda de gordura enquanto preserva sua massa muscular.`
    } else {
      const movementText = dailyMovement === 'sedentario' ? 'sedentário' :
                          dailyMovement === 'leve' ? 'levemente ativo' :
                          dailyMovement === 'moderado' ? 'moderadamente ativo' : 'muito ativo'

      emotional = 'Entendemos que nem sempre é fácil manter uma rotina de exercícios. A boa notícia é que as canetas emagrecedoras funcionam mesmo sem atividade física intensa, e podemos te ajudar a começar de forma gradual.'

      rational = `Identificamos seu nível de atividade como ${movementText}. Isso nos permite calcular seu metabolismo basal (TMB) e gasto calórico total de forma precisa, criando um plano alimentar que funciona para sua realidade atual.`
    }

    return { emotional, rational, color: 'blue' }
  }

  const getStep3Summary = () => {
    const { height, weight, biologicalSex } = userData

    let emotional = ''
    let rational = ''

    const imc = weight && height ? (weight / Math.pow(height / 100, 2)).toFixed(1) : 0
    const imcNum = parseFloat(imc.toString())

    if (imcNum < 18.5) {
      emotional = 'Seus dados mostram que você está abaixo do peso ideal. Vamos focar em ajudá-lo(a) a ganhar massa muscular de forma saudável e sustentável.'
    } else if (imcNum >= 18.5 && imcNum < 25) {
      emotional = 'Você está dentro da faixa de peso saudável! Agora vamos além dos números e focar na composição corporal ideal para você.'
    } else if (imcNum >= 25 && imcNum < 30) {
      emotional = 'Seus dados indicam sobrepeso, mas isso é apenas o começo da história. O mais importante é a composição corporal, e é nisso que vamos focar.'
    } else {
      emotional = 'Reconhecemos que você está em uma jornada desafiadora, mas estamos aqui para te apoiar. Com as ferramentas certas, a transformação é totalmente possível.'
    }

    const sexText = biologicalSex === 'masculino' ? 'homens' : 'mulheres'

    rational = `Com ${height}cm de altura e ${weight}kg, seu IMC é ${imc}. Mas o IMC é apenas um indicador inicial. O que realmente importa é seu percentual de gordura corporal e massa magra. ${sexText} têm composições corporais diferentes, e nossa análise considera isso para dar resultados precisos.`

    return { emotional, rational, color: 'emerald' }
  }

  const getStep4Summary = () => {
    const { age, goal, dailyRoutine } = userData

    let emotional = ''
    let rational = ''

    const goalText = goal === 'perder-gordura' ? 'perder gordura' :
                    goal === 'ganhar-massa' ? 'ganhar massa muscular' :
                    goal === 'definir' ? 'definir o corpo' :
                    goal === 'manter' ? 'manter o peso' : 'melhorar a saúde'

    emotional = `Seu objetivo de ${goalText} está totalmente ao seu alcance! Com ${age} anos, você está no momento perfeito para fazer essa transformação acontecer. Cada idade tem suas vantagens, e vamos aproveitar as suas.`

    const routineText = dailyRoutine === 'sedentaria' ? 'sedentária' :
                       dailyRoutine === 'leve' ? 'levemente ativa' :
                       dailyRoutine === 'moderada' ? 'moderadamente ativa' :
                       dailyRoutine === 'ativa' ? 'muito ativa' : 'extremamente ativa'

    rational = `Com uma rotina ${routineText} e o objetivo de ${goalText}, conseguimos calcular exatamente quantas calorias você precisa consumir por dia. Sua idade (${age} anos) também influencia seu metabolismo basal, e nossa fórmula considera todos esses fatores para dar recomendações precisas que funcionam para VOCÊ especificamente.`

    return { emotional, rational, color: 'orange' }
  }

  const summary = getStepSummary()

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Card className={`max-w-3xl w-full p-8 sm:p-12 shadow-2xl bg-white/95 backdrop-blur-xl border-2 border-${summary.color}-200 transition-all duration-500 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mb-4 animate-pulse">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Entendemos Você
          </h2>
          <p className="text-gray-600">
            Veja o que suas respostas revelam sobre sua jornada
          </p>
        </div>

        <div className="space-y-6 mb-8">
          {/* Resumo Emocional */}
          <div className={`p-6 rounded-2xl bg-gradient-to-br from-${summary.color}-50 to-${summary.color}-100 border-2 border-${summary.color}-200 transition-all duration-500 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={{ transitionDelay: '200ms' }}>
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-${summary.color}-500 to-${summary.color}-600 flex items-center justify-center flex-shrink-0`}>
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className={`text-lg font-bold text-${summary.color}-900 mb-2`}>
                  💜 Conexão Emocional
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {summary.emotional}
                </p>
              </div>
            </div>
          </div>

          {/* Resumo Racional */}
          <div className={`p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-100 border-2 border-blue-200 transition-all duration-500 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={{ transitionDelay: '400ms' }}>
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-900 mb-2">
                  🧠 Análise Técnica
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {summary.rational}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={`text-center transition-all duration-500 ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={{ transitionDelay: '600ms' }}>
          <Button
            onClick={onContinue}
            size="lg"
            className={`w-full sm:w-auto px-10 py-6 bg-gradient-to-r from-${summary.color}-600 to-${summary.color}-700 hover:from-${summary.color}-700 hover:to-${summary.color}-800 transition-all duration-300 hover:scale-105 text-lg font-semibold shadow-xl`}
          >
            Continuar Jornada
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
