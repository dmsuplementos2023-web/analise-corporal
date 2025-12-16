'use client'

import { useState } from 'react'
import { ArrowRight, ArrowLeft, Ruler } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Input } from '@/components/ui/input'
import { UserData } from '../page'
import { toast } from 'sonner'

interface FunnelStep3Props {
  userData: UserData
  onNext: (data: Partial<UserData>) => void
  onBack: () => void
}

export default function FunnelStep3({ userData, onNext, onBack }: FunnelStep3Props) {
  const [height, setHeight] = useState(userData.height?.toString() || '')
  const [weight, setWeight] = useState(userData.weight?.toString() || '')
  const [biologicalSex, setBiologicalSex] = useState(userData.biologicalSex || '')

  const handleNext = () => {
    const heightNum = parseFloat(height)
    const weightNum = parseFloat(weight)

    if (!height || !weight || !biologicalSex) {
      toast.error('⚠️ Campos obrigatórios', {
        description: 'Por favor, preencha todos os campos'
      })
      return
    }

    if (isNaN(heightNum) || heightNum < 100 || heightNum > 250) {
      toast.error('⚠️ Altura inválida', {
        description: 'Por favor, insira uma altura válida entre 100 e 250 cm'
      })
      return
    }

    if (isNaN(weightNum) || weightNum < 30 || weightNum > 300) {
      toast.error('⚠️ Peso inválido', {
        description: 'Por favor, insira um peso válido entre 30 e 300 kg'
      })
      return
    }

    toast.success('✅ Etapa 3 concluída!', {
      description: 'Avançando para próxima etapa...'
    })

    setTimeout(() => {
      onNext({
        height: heightNum,
        weight: weightNum,
        biologicalSex
      })
    }, 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-2xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-emerald-600 mb-4">
            <Ruler className="w-5 h-5" />
            <span className="text-sm font-semibold">Etapa 3 de 5 - Dados Corporais</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 h-2 rounded-full transition-all duration-300" style={{ width: '60%' }}></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Suas medidas corporais
          </h2>
          <p className="text-gray-600">
            Essas informações são essenciais para calcular seu percentual de gordura
          </p>
        </div>

        <div className="space-y-8">
          {/* Altura */}
          <div>
            <Label htmlFor="height" className="text-lg font-semibold text-gray-900 mb-4 block">
              Qual sua altura? (em cm)
            </Label>
            <Input
              id="height"
              type="number"
              placeholder="Ex: 175"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="text-lg p-6"
              min="100"
              max="250"
            />
            <p className="text-sm text-gray-500 mt-2">
              Digite apenas números (exemplo: 175 para 1,75m)
            </p>
          </div>

          {/* Peso */}
          <div>
            <Label htmlFor="weight" className="text-lg font-semibold text-gray-900 mb-4 block">
              Qual seu peso atual? (em kg)
            </Label>
            <Input
              id="weight"
              type="number"
              placeholder="Ex: 70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="text-lg p-6"
              min="30"
              max="300"
              step="0.1"
            />
            <p className="text-sm text-gray-500 mt-2">
              Pode usar vírgula ou ponto para decimais (exemplo: 70.5)
            </p>
          </div>

          {/* Sexo Biológico */}
          <div>
            <Label className="text-lg font-semibold text-gray-900 mb-4 block">
              Sexo biológico
            </Label>
            <p className="text-sm text-gray-500 mb-4">
              Essa informação é importante para cálculos precisos de composição corporal
            </p>
            <RadioGroup value={biologicalSex} onValueChange={setBiologicalSex}>
              <div className="space-y-3">
                {[
                  { value: 'masculino', label: 'Masculino' },
                  { value: 'feminino', label: 'Feminino' }
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-emerald-300 hover:shadow-md ${
                      biologicalSex === option.value
                        ? 'border-emerald-600 bg-emerald-50 shadow-lg'
                        : 'border-gray-200 bg-white'
                    }`}
                    onClick={() => setBiologicalSex(option.value)}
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
            className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 hover:scale-105"
          >
            Continuar
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
