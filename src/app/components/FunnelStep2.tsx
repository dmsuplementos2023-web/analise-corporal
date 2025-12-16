'use client'

import { useState } from 'react'
import { ArrowRight, ArrowLeft, Activity } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { UserData } from '../page'
import { toast } from 'sonner'

interface FunnelStep2Props {
  userData: UserData
  onNext: (data: Partial<UserData>) => void
  onBack: () => void
}

export default function FunnelStep2({ userData, onNext, onBack }: FunnelStep2Props) {
  const [practicesActivity, setPracticesActivity] = useState<boolean | undefined>(
    userData.practicesActivity
  )
  const [activityType, setActivityType] = useState(userData.activityType || '')
  const [weeklyFrequency, setWeeklyFrequency] = useState(userData.weeklyFrequency || '')
  const [intensity, setIntensity] = useState(userData.intensity || '')
  const [dailyMovement, setDailyMovement] = useState(userData.dailyMovement || '')

  const handleNext = () => {
    if (practicesActivity === undefined) {
      toast.error('⚠️ Campo obrigatório', {
        description: 'Por favor, informe se pratica atividade física'
      })
      return
    }

    if (practicesActivity) {
      if (!activityType || !weeklyFrequency || !intensity) {
        toast.error('⚠️ Campos obrigatórios', {
          description: 'Por favor, complete todas as informações sobre sua atividade'
        })
        return
      }
    } else {
      if (!dailyMovement) {
        toast.error('⚠️ Campo obrigatório', {
          description: 'Por favor, informe seu nível de movimento diário'
        })
        return
      }
    }

    toast.success('✅ Etapa 2 concluída!', {
      description: 'Avançando para próxima etapa...'
    })

    setTimeout(() => {
      onNext({
        practicesActivity,
        activityType: practicesActivity ? activityType : undefined,
        weeklyFrequency: practicesActivity ? weeklyFrequency : undefined,
        intensity: practicesActivity ? intensity : undefined,
        dailyMovement: !practicesActivity ? dailyMovement : undefined
      })
    }, 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-2xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-blue-600 mb-4">
            <Activity className="w-5 h-5" />
            <span className="text-sm font-semibold">Etapa 2 de 5 - Atividade Física</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 h-2 rounded-full transition-all duration-300" style={{ width: '40%' }}></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Sobre sua rotina de exercícios
          </h2>
          <p className="text-gray-600">
            Entender sua atividade física nos ajuda a calcular seu gasto calórico
          </p>
        </div>

        <div className="space-y-8">
          {/* Pergunta principal */}
          <div>
            <Label className="text-lg font-semibold text-gray-900 mb-4 block">
              Você pratica atividade física regularmente?
            </Label>
            <RadioGroup 
              value={practicesActivity === undefined ? '' : practicesActivity ? 'sim' : 'nao'} 
              onValueChange={(value) => setPracticesActivity(value === 'sim')}
            >
              <div className="space-y-3">
                {[
                  { value: 'sim', label: 'Sim, pratico regularmente' },
                  { value: 'nao', label: 'Não pratico' }
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-blue-300 hover:shadow-md ${
                      (practicesActivity === true && option.value === 'sim') ||
                      (practicesActivity === false && option.value === 'nao')
                        ? 'border-blue-600 bg-blue-50 shadow-lg'
                        : 'border-gray-200 bg-white'
                    }`}
                    onClick={() => setPracticesActivity(option.value === 'sim')}
                  >
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="cursor-pointer flex-1 text-base">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          {/* Se pratica atividade */}
          {practicesActivity === true && (
            <div className="space-y-8 animate-in slide-in-from-top duration-300">
              <div>
                <Label className="text-lg font-semibold text-gray-900 mb-4 block">
                  Que tipo de atividade você pratica?
                </Label>
                <RadioGroup value={activityType} onValueChange={setActivityType}>
                  <div className="space-y-3">
                    {[
                      { value: 'musculacao', label: 'Musculação' },
                      { value: 'cardio', label: 'Cardio (corrida, bike, natação)' },
                      { value: 'funcional', label: 'Treino funcional' },
                      { value: 'esportes', label: 'Esportes' },
                      { value: 'misto', label: 'Misto (musculação + cardio)' }
                    ].map((option) => (
                      <div
                        key={option.value}
                        className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-blue-300 hover:shadow-md ${
                          activityType === option.value
                            ? 'border-blue-600 bg-blue-50 shadow-lg'
                            : 'border-gray-200 bg-white'
                        }`}
                        onClick={() => setActivityType(option.value)}
                      >
                        <RadioGroupItem value={option.value} id={`type-${option.value}`} />
                        <Label htmlFor={`type-${option.value}`} className="cursor-pointer flex-1 text-base">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-lg font-semibold text-gray-900 mb-4 block">
                  Quantas vezes por semana?
                </Label>
                <RadioGroup value={weeklyFrequency} onValueChange={setWeeklyFrequency}>
                  <div className="space-y-3">
                    {[
                      { value: '1-2', label: '1-2 vezes' },
                      { value: '3-4', label: '3-4 vezes' },
                      { value: '5-6', label: '5-6 vezes' },
                      { value: '7+', label: '7 vezes' }
                    ].map((option) => (
                      <div
                        key={option.value}
                        className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-blue-300 hover:shadow-md ${
                          weeklyFrequency === option.value
                            ? 'border-blue-600 bg-blue-50 shadow-lg'
                            : 'border-gray-200 bg-white'
                        }`}
                        onClick={() => setWeeklyFrequency(option.value)}
                      >
                        <RadioGroupItem value={option.value} id={`freq-${option.value}`} />
                        <Label htmlFor={`freq-${option.value}`} className="cursor-pointer flex-1 text-base">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-lg font-semibold text-gray-900 mb-4 block">
                  Qual a intensidade dos seus treinos?
                </Label>
                <RadioGroup value={intensity} onValueChange={setIntensity}>
                  <div className="space-y-3">
                    {[
                      { value: 'leve', label: 'Leve (exercícios suaves)' },
                      { value: 'moderada', label: 'Moderada (esforço médio)' },
                      { value: 'intensa', label: 'Intensa (esforço alto)' },
                      { value: 'muito-intensa', label: 'Muito intensa (atleta)' }
                    ].map((option) => (
                      <div
                        key={option.value}
                        className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-blue-300 hover:shadow-md ${
                          intensity === option.value
                            ? 'border-blue-600 bg-blue-50 shadow-lg'
                            : 'border-gray-200 bg-white'
                        }`}
                        onClick={() => setIntensity(option.value)}
                      >
                        <RadioGroupItem value={option.value} id={`int-${option.value}`} />
                        <Label htmlFor={`int-${option.value}`} className="cursor-pointer flex-1 text-base">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Se não pratica atividade */}
          {practicesActivity === false && (
            <div className="animate-in slide-in-from-top duration-300">
              <Label className="text-lg font-semibold text-gray-900 mb-4 block">
                Como você descreveria seu movimento diário?
              </Label>
              <RadioGroup value={dailyMovement} onValueChange={setDailyMovement}>
                <div className="space-y-3">
                  {[
                    { value: 'sedentario', label: 'Sedentário (maior parte do dia sentado)' },
                    { value: 'leve', label: 'Levemente ativo (caminho um pouco)' },
                    { value: 'moderado', label: 'Moderadamente ativo (caminho bastante)' },
                    { value: 'ativo', label: 'Muito ativo (trabalho físico)' }
                  ].map((option) => (
                    <div
                      key={option.value}
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-blue-300 hover:shadow-md ${
                        dailyMovement === option.value
                          ? 'border-blue-600 bg-blue-50 shadow-lg'
                          : 'border-gray-200 bg-white'
                      }`}
                      onClick={() => setDailyMovement(option.value)}
                    >
                      <RadioGroupItem value={option.value} id={`move-${option.value}`} />
                      <Label htmlFor={`move-${option.value}`} className="cursor-pointer flex-1 text-base">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>
          )}
        </div>

        <div className="flex gap-4 mt-8">
          <Button
            onClick={onBack}
            variant="outline"
            size="lg"
            className="flex-1"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Voltar
          </Button>
          <Button
            onClick={handleNext}
            size="lg"
            className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 hover:scale-105"
          >
            Continuar
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
