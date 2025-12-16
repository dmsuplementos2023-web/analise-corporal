'use client'

import { useState } from 'react'
import { ArrowRight, ArrowLeft, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Input } from '@/components/ui/input'
import { UserData } from '../page'
import { toast } from 'sonner'

interface FunnelStep4Props {
  userData: UserData
  onNext: (data: Partial<UserData>) => void
  onBack: () => void
}

export default function FunnelStep4({ userData, onNext, onBack }: FunnelStep4Props) {
  const [age, setAge] = useState(userData.age?.toString() || '')
  const [goal, setGoal] = useState(userData.goal || '')
  const [dailyRoutine, setDailyRoutine] = useState(userData.dailyRoutine || '')

  const handleNext = () => {
    const ageNum = parseInt(age)

    if (!age || !goal || !dailyRoutine) {
      toast.error('⚠️ Campos obrigatórios', {
        description: 'Por favor, preencha todos os campos'
      })
      return
    }

    if (isNaN(ageNum) || ageNum < 15 || ageNum > 100) {
      toast.error('⚠️ Idade inválida', {
        description: 'Por favor, insira uma idade válida entre 15 e 100 anos'
      })
      return
    }

    toast.success('✅ Etapa 4 concluída!', {
      description: 'Avançando para informações sobre medicação...'
    })

    setTimeout(() => {
      onNext({
        age: ageNum,
        goal,
        dailyRoutine
      })
    }, 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-2xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-orange-600 mb-4">
            <Target className="w-5 h-5" />
            <span className="text-sm font-semibold">Etapa 4 de 9 - Informações Complementares</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 h-2 rounded-full transition-all duration-300" style={{ width: '44.4%' }}></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Últimas informações
          </h2>
          <p className="text-gray-600">
            Estamos quase lá! Essas informações completam seu perfil
          </p>
        </div>

        <div className="space-y-8">
          {/* Idade */}
          <div>
            <Label htmlFor="age" className="text-lg font-semibold text-gray-900 mb-4 block">
              Qual sua idade?
            </Label>
            <Input
              id="age"
              type="number"
              placeholder="Ex: 30"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="text-lg p-6"
              min="15"
              max="100"
            />
          </div>

          {/* Objetivo */}
          <div>
            <Label className="text-lg font-semibold text-gray-900 mb-4 block">
              Qual seu principal objetivo?
            </Label>
            <RadioGroup value={goal} onValueChange={setGoal}>
              <div className="space-y-3">
                {[
                  { value: 'perder-gordura', label: 'Perder gordura' },
                  { value: 'ganhar-massa', label: 'Ganhar massa muscular' },
                  { value: 'definir', label: 'Definir o corpo' },
                  { value: 'manter', label: 'Manter o peso atual' },
                  { value: 'saude', label: 'Melhorar saúde geral' }
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-orange-300 hover:shadow-md ${
                      goal === option.value
                        ? 'border-orange-600 bg-orange-50 shadow-lg'
                        : 'border-gray-200 bg-white'
                    }`}
                    onClick={() => setGoal(option.value)}
                  >
                    <RadioGroupItem value={option.value} id={`goal-${option.value}`} />
                    <Label htmlFor={`goal-${option.value}`} className="cursor-pointer flex-1 text-base">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          {/* Rotina Diária */}
          <div>
            <Label className="text-lg font-semibold text-gray-900 mb-4 block">
              Como é sua rotina diária?
            </Label>
            <RadioGroup value={dailyRoutine} onValueChange={setDailyRoutine}>
              <div className="space-y-3">
                {[
                  { value: 'sedentaria', label: 'Sedentário(a) (trabalho sentado, pouco movimento)' },
                  { value: 'leve', label: 'Levemente ativo(a) (caminho um pouco durante o dia)' },
                  { value: 'moderada', label: 'Moderadamente ativo(a) (me movimento bastante)' },
                  { value: 'ativa', label: 'Muito ativo(a) (trabalho físico ou muito movimento)' },
                  { value: 'intensa', label: 'Extremamente ativo(a) (atleta ou trabalho muito físico)' }
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-orange-300 hover:shadow-md ${
                      dailyRoutine === option.value
                        ? 'border-orange-600 bg-orange-50 shadow-lg'
                        : 'border-gray-200 bg-white'
                    }`}
                    onClick={() => setDailyRoutine(option.value)}
                  >
                    <RadioGroupItem value={option.value} id={`routine-${option.value}`} />
                    <Label htmlFor={`routine-${option.value}`} className="cursor-pointer flex-1 text-base">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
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
            className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 transition-all duration-300 hover:scale-105"
          >
            Continuar
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
