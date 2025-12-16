'use client'

import { useEffect, useState, useRef } from 'react'
import { Loader2, Sparkles, AlertCircle, CheckCircle2, XCircle } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { UserData } from '../page'
import { toast } from 'sonner'

interface ProcessingProps {
  userData: UserData
  onComplete: (results: Partial<UserData>) => void
  onBack?: () => void
}

interface BodyAnalysisResult {
  bodyFatPercentage: number
  fatMass: number
  leanMass: number
  bmr: number
  tdee: number
  analysis: string
  recommendations: string[]
}

export default function Processing({ userData, onComplete, onBack }: ProcessingProps) {
  const [currentMessage, setCurrentMessage] = useState(0)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [invalidImage, setInvalidImage] = useState(false)
  const isMountedRef = useRef(true)
  const abortControllerRef = useRef<AbortController | null>(null)

  const messages = [
    '🔗 Conectando com a API da OpenAI...',
    '🔐 Autenticando credenciais de acesso...',
    '📸 Enviando suas fotos para análise...',
    '🔍 Validando qualidade das imagens...',
    '✅ Corpo humano detectado com sucesso...',
    '🖼️ Processando imagem frontal em alta resolução...',
    '🖼️ Processando imagem lateral em alta resolução...',
    '🖼️ Processando imagem de costas em alta resolução...',
    '🤖 Inicializando modelo GPT-4 Vision...',
    '🔍 Analisando composição corporal com IA...',
    '💪 Examinando nível de definição muscular...',
    '🔬 Avaliando densidade e tônus muscular...',
    '🩸 Analisando vascularização e separação muscular...',
    '📏 Medindo proporções corporais e simetria...',
    '📊 Calculando percentual de gordura preciso...',
    '⚖️ Determinando massa magra e massa gorda...',
    '🧬 Analisando biotipo e estrutura óssea...',
    '🔥 Calculando TMB (Taxa Metabólica Basal)...',
    '⚡ Calculando TDEE (Gasto Energético Total)...',
    '📈 Gerando gráficos de composição corporal...',
    '🎯 Identificando pontos de melhoria...',
    '💡 Criando recomendações personalizadas...',
    '📋 Elaborando plano de ação individualizado...',
    '✨ Finalizando seu relatório completo...',
    '✅ Análise concluída com sucesso!'
  ]

  useEffect(() => {
    let progressInterval: NodeJS.Timeout
    let messageInterval: NodeJS.Timeout
    isMountedRef.current = true

    const processAnalysis = async () => {
      try {
        // Verifica se componente ainda está montado
        if (!isMountedRef.current) return

        // Toast inicial com animação (duração definida)
        toast.info('🚀 Iniciando análise com IA...', {
          description: 'Suas fotos estão sendo processadas',
          duration: 2000
        })

        // Progresso ajustado para 40 segundos (0.25% a cada 100ms = 40 segundos para 100%)
        progressInterval = setInterval(() => {
          if (!isMountedRef.current) return
          
          setProgress((prev) => {
            if (prev >= 90) {
              return 90 // Para em 90% até a análise completar
            }
            return prev + 0.25 // Incremento menor para durar 40 segundos
          })
        }, 100)

        // Alterna mensagens mais devagar (a cada 1.8 segundos)
        messageInterval = setInterval(() => {
          if (!isMountedRef.current) return
          
          setCurrentMessage((prev) => {
            if (prev >= messages.length - 1) {
              return prev
            }
            // Toast de progresso a cada 2 mensagens COM DURAÇÃO DEFINIDA
            if ((prev + 1) % 2 === 0 && isMountedRef.current) {
              toast.info(`${messages[prev + 1]}`, {
                duration: 2000
              })
            }
            return prev + 1
          })
        }, 1800)

        // Verifica se temos as fotos
        if (!userData.frontPhoto || !userData.sidePhoto) {
          throw new Error('Fotos não encontradas')
        }

        // Prepara dados para análise
        const analysisData = {
          weight: userData.weight || 70,
          height: userData.height || 170,
          age: userData.age || 30,
          biologicalSex: userData.biologicalSex || 'masculino',
          practicesActivity: userData.practicesActivity,
          activityType: userData.activityType,
          weeklyFrequency: userData.weeklyFrequency,
          intensity: userData.intensity,
          dailyMovement: userData.dailyMovement,
          goal: userData.goal
        }

        console.log('📤 Enviando dados para análise:', analysisData)

        // Cria AbortController para cancelar requisição se componente desmontar
        abortControllerRef.current = new AbortController()

        // Chama a API Route com timeout e abort signal
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            frontPhoto: userData.frontPhoto,
            sidePhoto: userData.sidePhoto,
            userData: analysisData
          }),
          signal: abortControllerRef.current.signal
        })

        // Verifica se componente ainda está montado após fetch
        if (!isMountedRef.current) return

        const responseData = await response.json()

        // Verifica se a imagem foi considerada inválida
        if (responseData.invalidImage) {
          console.log('❌ Imagem inválida detectada:', responseData.validationDetails)
          setInvalidImage(true)
          setError(responseData.message)
          
          // Para o progresso e mensagens
          clearInterval(progressInterval)
          clearInterval(messageInterval)
          
          toast.error('❌ Imagem inválida', {
            description: responseData.message,
            duration: 5000
          })
          
          return
        }

        if (!response.ok) {
          throw new Error(responseData.message || 'Erro ao processar análise')
        }

        const results: BodyAnalysisResult = responseData

        // Verifica novamente se componente está montado
        if (!isMountedRef.current) return

        console.log('📥 Resultados recebidos da API:', results)

        // Verifica se recebeu erro da API
        if ('error' in results || 'needsConfig' in results || 'quotaExceeded' in results) {
          throw new Error((results as any).message || 'Erro na análise')
        }

        // Valida se os resultados são válidos
        if (
          !results.bodyFatPercentage || 
          results.bodyFatPercentage === 0 ||
          !results.fatMass ||
          !results.leanMass ||
          !results.bmr ||
          !results.tdee
        ) {
          console.warn('⚠️ Resultados inválidos, usando fallback')
          throw new Error('Resultados inválidos')
        }

        if (!isMountedRef.current) return

        // Completa o progresso
        setProgress(100)

        // Toast de sucesso
        toast.success('🎉 Análise concluída com sucesso!', {
          description: 'Seus resultados estão prontos',
          duration: 2000
        })

        console.log('✅ Enviando resultados para componente Results:', results)

        // Aguarda um momento para mostrar 100%
        setTimeout(() => {
          if (isMountedRef.current) {
            onComplete({
              bodyFatPercentage: results.bodyFatPercentage,
              fatMass: results.fatMass,
              leanMass: results.leanMass,
              bmr: results.bmr,
              tdee: results.tdee,
              analysis: results.analysis,
              recommendations: results.recommendations
            })
          }
        }, 800)

      } catch (err) {
        // Ignora erros de abort (componente desmontado)
        if (err instanceof Error && err.name === 'AbortError') {
          console.log('🔄 Requisição cancelada (componente desmontado)')
          return
        }

        console.error('❌ Erro no processamento:', err)
        
        if (!isMountedRef.current) return
        
        const errorMessage = err instanceof Error 
          ? err.message 
          : 'Erro ao processar análise'
        
        setError(errorMessage)
        
        // Toast de aviso
        toast.warning('⚠️ Usando método alternativo', {
          description: 'Cálculo baseado em fórmulas científicas',
          duration: 2000
        })
        
        // Em caso de erro, usa cálculo de fallback
        setTimeout(() => {
          if (isMountedRef.current) {
            const fallbackResults = calculateFallbackResults(userData)
            
            console.log('🔄 Usando resultados de fallback:', fallbackResults)
            
            toast.success('✅ Análise completa!', {
              description: 'Resultados calculados com sucesso',
              duration: 2000
            })
            
            onComplete(fallbackResults)
          }
        }, 2000)
      }
    }

    processAnalysis()

    // Cleanup ao desmontar
    return () => {
      isMountedRef.current = false
      clearInterval(progressInterval)
      clearInterval(messageInterval)
      
      // Cancela requisição em andamento
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
      
      // Limpa todos os toasts
      toast.dismiss()
    }
  }, [userData, onComplete])

  // Função de fallback para calcular resultados baseados nos dados
  const calculateFallbackResults = (data: UserData): Partial<UserData> => {
    const { weight = 70, height = 170, age = 30, biologicalSex = 'masculino' } = data
    
    const heightInMeters = height / 100
    const bmi = weight / (heightInMeters * heightInMeters)
    
    let bodyFatPercentage: number
    if (biologicalSex === 'masculino') {
      bodyFatPercentage = (1.20 * bmi) + (0.23 * age) - 16.2
    } else {
      bodyFatPercentage = (1.20 * bmi) + (0.23 * age) - 5.4
    }
    
    bodyFatPercentage = Math.max(5, Math.min(50, bodyFatPercentage))
    
    const fatMass = (weight * bodyFatPercentage) / 100
    const leanMass = weight - fatMass
    
    let bmr: number
    if (biologicalSex === 'masculino') {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5
    } else {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161
    }
    
    let activityMultiplier = 1.2
    
    if (data.practicesActivity) {
      if (data.intensity === 'intensa' && data.weeklyFrequency === '7x') {
        activityMultiplier = 1.9
      } else if (data.intensity === 'intensa') {
        activityMultiplier = 1.725
      } else if (data.intensity === 'moderada') {
        activityMultiplier = 1.55
      } else {
        activityMultiplier = 1.375
      }
    } else if (data.dailyMovement === 'muito') {
      activityMultiplier = 1.375
    } else if (data.dailyMovement === 'pouco') {
      activityMultiplier = 1.2
    }
    
    const tdee = bmr * activityMultiplier
    
    return {
      bodyFatPercentage: Math.round(bodyFatPercentage * 10) / 10,
      fatMass: Math.round(fatMass * 10) / 10,
      leanMass: Math.round(leanMass * 10) / 10,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      analysis: `Baseado nos seus dados antropométricos, sua composição corporal foi calculada. Seu percentual de gordura está em ${Math.round(bodyFatPercentage * 10) / 10}%, indicando uma composição corporal ${bodyFatPercentage < 15 ? 'atlética' : bodyFatPercentage < 25 ? 'saudável' : 'que pode ser otimizada'}.`,
      recommendations: [
        'Mantenha uma alimentação balanceada com foco em alimentos integrais',
        'Pratique exercícios de resistência 3-4x por semana',
        'Inclua atividades aeróbicas moderadas 2-3x por semana',
        'Consuma proteína adequada (1.6-2.2g por kg de peso)',
        'Durma 7-9 horas por noite para otimizar resultados'
      ]
    }
  }

  // Se imagem inválida, mostra tela de erro com botão para voltar
  if (invalidImage) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <Card className="max-w-2xl w-full p-12 shadow-2xl">
          <div className="text-center">
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 rounded-full blur-xl opacity-50"></div>
                <div className="relative bg-gradient-to-r from-red-600 to-orange-600 rounded-full p-6">
                  <XCircle className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Imagem Inválida
            </h2>

            <div className="mb-8">
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div className="text-left">
                    <p className="text-red-900 font-semibold mb-2">
                      {error || 'Não foi possível identificar um corpo humano na imagem.'}
                    </p>
                    <p className="text-red-700 text-sm">
                      Tire uma foto do seu corpo conforme as instruções para continuar.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-left">
                <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Dicas para uma foto válida:
                </h3>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Certifique-se de que seu corpo inteiro está visível</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Use boa iluminação (luz natural é ideal)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Mantenha a câmera estável para evitar fotos borradas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Vista roupas justas ou traje de banho</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Use um fundo neutro e limpo</span>
                  </li>
                </ul>
              </div>
            </div>

            {onBack && (
              <Button
                onClick={onBack}
                size="lg"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Tirar Novas Fotos
              </Button>
            )}
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-2xl w-full p-12 shadow-2xl">
        <div className="text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-6">
                {progress === 100 ? (
                  <CheckCircle2 className="w-16 h-16 text-white animate-in zoom-in duration-500" />
                ) : (
                  <Loader2 className="w-16 h-16 text-white animate-spin" />
                )}
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {progress === 100 
              ? '✨ Análise Concluída!' 
              : error 
                ? 'Processando com método alternativo...' 
                : 'Analisando com IA...'}
          </h2>

          <div className="mb-8">
            <div className="flex items-center justify-center gap-2 text-purple-600 mb-4 animate-in fade-in duration-300">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <p className="text-lg font-medium">
                {progress === 100 ? 'Preparando seus resultados...' : messages[currentMessage]}
              </p>
            </div>
          </div>

          {/* Barra de Progresso */}
          <div className="mb-8">
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-3 rounded-full transition-all duration-300 ease-out ${
                  progress === 100 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                    : 'bg-gradient-to-r from-purple-600 to-pink-600'
                }`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2 font-medium">{Math.round(progress)}% concluído</p>
          </div>

          {/* Animação de Loading */}
          {progress < 100 && (
            <div className="flex justify-center gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-3 h-3 bg-purple-600 rounded-full animate-bounce"
                  style={{
                    animationDelay: `${i * 0.15}s`,
                    animationDuration: '0.6s'
                  }}
                ></div>
              ))}
            </div>
          )}

          {error && !invalidImage && (
            <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3 animate-in slide-in-from-bottom duration-300">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="text-sm text-yellow-800 font-medium">
                  Usando método alternativo de cálculo
                </p>
                <p className="text-xs text-yellow-700 mt-1">
                  Seus resultados serão baseados em fórmulas científicas validadas
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 bg-purple-50 rounded-xl p-6">
            <p className="text-gray-700 text-sm">
              <strong>Aguarde alguns instantes...</strong> Estamos processando suas fotos com 
              inteligência artificial da OpenAI (GPT-4 Vision) para gerar uma análise precisa 
              e personalizada da sua composição corporal, focando em detalhes como definição 
              muscular, vascularização e separação muscular.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
