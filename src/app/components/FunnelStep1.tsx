'use client'

import { useState } from 'react'
import { ArrowRight, ArrowLeft, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { UserData } from '../page'
import { toast } from 'sonner'

interface FunnelStep1Props {
  userData: UserData
  onNext: (data: Partial<UserData>) => void
  onBack: () => void
}

export default function FunnelStep1({ userData, onNext, onBack }: FunnelStep1Props) {
  const [bodyFeeling, setBodyFeeling] = useState(userData.bodyFeeling || '')
  const [effortReflection, setEffortReflection] = useState(userData.effortReflection || '')
  const [mainConcern, setMainConcern] = useState(userData.mainConcern || '')
  const [mainConcernOther, setMainConcernOther] = useState(userData.mainConcernOther || '')

  const handleNext = () => {
    if (!bodyFeeling || !effortReflection || !mainConcern) {
      toast.error('⚠️ Campos obrigatórios', {
        description: 'Por favor, responda todas as perguntas para continuar'
      })
      return
    }
    
    if (mainConcern === 'outro' && !mainConcernOther.trim()) {
      toast.error('⚠️ Campo obrigatório', {
        description: 'Por favor, descreva o que mais te incomoda'
      })
      return
    }

    toast.success('✅ Etapa 1 concluída!', {
      description: 'Avançando para próxima etapa...'
    })

    setTimeout(() => {
      onNext({
        bodyFeeling,
        effortReflection,
        mainConcern,
        mainConcernOther: mainConcern === 'outro' ? mainConcernOther : undefined
      })
    }, 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-2xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-purple-600 mb-4">
            <Heart className="w-5 h-5" />
            <span className="text-sm font-semibold">Etapa 1 de 5 - Conexão Emocional</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-300" style={{ width: '20%' }}></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Vamos começar entendendo você
          </h2>
          <p className="text-gray-600">
            Suas respostas nos ajudam a criar uma análise verdadeiramente personalizada
          </p>
        </div>

        <div className="space-y-8">
          {/* Pergunta 1 */}
          <div>
            <Label className="text-lg font-semibold text-gray-900 mb-4 block">
              Como você tem se sentido em relação ao seu corpo ultimamente?
            </Label>
            <RadioGroup value={bodyFeeling} onValueChange={setBodyFeeling}>
              <div className="space-y-3">
                {[
                  { value: 'insatisfeito', label: 'Insatisfeito(a)' },
                  { value: 'neutro', label: 'Neutro(a)' },
                  { value: 'motivado', label: 'Motivado(a)' },
                  { value: 'preocupado', label: 'Preocupado(a)' },
                  { value: 'poderia-melhorar', label: 'Sinto que poderia estar melhor' }
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-purple-300 hover:shadow-md ${
                      bodyFeeling === option.value
                        ? 'border-purple-600 bg-purple-50 shadow-lg'
                        : 'border-gray-200 bg-white'
                    }`}
                    onClick={() => setBodyFeeling(option.value)}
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

          {/* Pergunta 2 */}
          <div>
            <Label className="text-lg font-semibold text-gray-900 mb-4 block">
              Você sente que seu corpo reflete o esforço que você tem feito?
            </Label>
            <RadioGroup value={effortReflection} onValueChange={setEffortReflection}>
              <div className="space-y-3">
                {[
                  { value: 'sim', label: 'Sim' },
                  { value: 'nao', label: 'Não' },
                  { value: 'mais-ou-menos', label: 'Mais ou menos' }
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-purple-300 hover:shadow-md ${
                      effortReflection === option.value
                        ? 'border-purple-600 bg-purple-50 shadow-lg'
                        : 'border-gray-200 bg-white'
                    }`}
                    onClick={() => setEffortReflection(option.value)}
                  >
                    <RadioGroupItem value={option.value} id={`effort-${option.value}`} />
                    <Label htmlFor={`effort-${option.value}`} className="cursor-pointer flex-1 text-base">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          {/* Pergunta 3 */}
          <div>
            <Label className="text-lg font-semibold text-gray-900 mb-4 block">
              O que mais te incomoda hoje no seu corpo?
            </Label>
            <RadioGroup value={mainConcern} onValueChange={setMainConcern}>
              <div className="space-y-3">
                {[
                  { value: 'gordura-abdominal', label: 'Gordura abdominal' },
                  { value: 'falta-definicao', label: 'Falta de definição' },
                  { value: 'peso', label: 'Peso' },
                  { value: 'falta-constancia', label: 'Falta de constância' },
                  { value: 'outro', label: 'Outro' }
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-purple-300 hover:shadow-md ${
                      mainConcern === option.value
                        ? 'border-purple-600 bg-purple-50 shadow-lg'
                        : 'border-gray-200 bg-white'
                    }`}
                    onClick={() => setMainConcern(option.value)}
                  >
                    <RadioGroupItem value={option.value} id={`concern-${option.value}`} />
                    <Label htmlFor={`concern-${option.value}`} className="cursor-pointer flex-1 text-base">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>

            {mainConcern === 'outro' && (
              <div className="mt-4 animate-in slide-in-from-top duration-300">
                <Textarea
                  placeholder="Descreva o que mais te incomoda..."
                  value={mainConcernOther}
                  onChange={(e) => setMainConcernOther(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            )}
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
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 hover:scale-105"
          >
            Continuar
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
