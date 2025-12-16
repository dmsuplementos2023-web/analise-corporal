'use client'

import { useState } from 'react'
import { ArrowRight, ArrowLeft, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { UserData } from '../page'
import { toast } from 'sonner'

interface FunnelStep7Props {
  userData: UserData
  onNext: (data: Partial<UserData>) => void
  onBack: () => void
}

export default function FunnelStep7({ userData, onNext, onBack }: FunnelStep7Props) {
  const [usageTime, setUsageTime] = useState(userData.usageTime || '')

  const handleNext = () => {
    if (!usageTime) {
      toast.error('⚠️ Campo obrigatório', {
        description: 'Por favor, selecione há quanto tempo você utiliza a caneta'
      })
      return
    }

    toast.success('✅ Etapa 7 concluída!', {
      description: 'Avançando para última aplicação...'
    })

    setTimeout(() => {
      onNext({
        usageTime
      })
    }, 500)
  }

  const timeOptions = [
    { value: 'menos-1-mes', label: 'Menos de 1 mês' },
    { value: '1-mes', label: '1 mês' },
    { value: '2-meses', label: '2 meses' },
    { value: '3-meses', label: '3 meses' },
    { value: '4-6-meses', label: '4 a 6 meses' },
    { value: '7-12-meses', label: '7 a 12 meses' },
    { value: 'mais-1-ano', label: 'Mais de 1 ano' }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-2xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-orange-600 mb-4">
            <Clock className="w-5 h-5" />
            <span className="text-sm font-semibold">Etapa 7 de 8 - Tempo de Uso</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 h-2 rounded-full transition-all duration-300" style={{ width: '87.5%' }}></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Há quanto tempo você utiliza essa caneta?
          </h2>
          <p className="text-gray-600">
            Informe o período de uso da medicação
          </p>
        </div>

        <div className="space-y-4">
          <RadioGroup value={usageTime} onValueChange={setUsageTime}>
            <div className="space-y-3">
              {timeOptions.map((option) => (
                <div
                  key={option.value}
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-orange-300 hover:shadow-md ${
                    usageTime === option.value
                      ? 'border-orange-600 bg-orange-50 shadow-lg'
                      : 'border-gray-200 bg-white'
                  }`}
                  onClick={() => setUsageTime(option.value)}
                >
                  <RadioGroupItem value={option.value} id={`time-${option.value}`} />
                  <Label htmlFor={`time-${option.value}`} className="cursor-pointer flex-1 text-base font-medium">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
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
