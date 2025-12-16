'use client'

import { useState } from 'react'
import { ArrowRight, ArrowLeft, Pill } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Input } from '@/components/ui/input'
import { UserData } from '../page'
import { toast } from 'sonner'

interface FunnelStep6Props {
  userData: UserData
  onNext: (data: Partial<UserData>) => void
  onBack: () => void
}

export default function FunnelStep6({ userData, onNext, onBack }: FunnelStep6Props) {
  const [dose, setDose] = useState(userData.dose || '')
  const [otherDose, setOtherDose] = useState(userData.otherDose || '')

  const handleNext = () => {
    if (!dose) {
      toast.error('⚠️ Campo obrigatório', {
        description: 'Por favor, selecione a dose que você está utilizando'
      })
      return
    }

    if (dose === 'outra' && !otherDose.trim()) {
      toast.error('⚠️ Campo obrigatório', {
        description: 'Por favor, especifique a dose que você está utilizando'
      })
      return
    }

    toast.success('✅ Etapa 6 concluída!', {
      description: 'Avançando para tempo de uso...'
    })

    setTimeout(() => {
      onNext({
        dose,
        otherDose: dose === 'outra' ? otherDose : undefined
      })
    }, 500)
  }

  const doses = [
    { value: '0.25', label: '0,25 mg' },
    { value: '0.5', label: '0,5 mg' },
    { value: '1.0', label: '1,0 mg' },
    { value: '1.7', label: '1,7 mg' },
    { value: '2.4', label: '2,4 mg' },
    { value: '2.5', label: '2,5 mg' },
    { value: '5', label: '5 mg' },
    { value: '7.5', label: '7,5 mg' },
    { value: '10', label: '10 mg' },
    { value: '12.5', label: '12,5 mg' },
    { value: '15', label: '15 mg' },
    { value: 'outra', label: 'Outra' }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-2xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-orange-600 mb-4">
            <Pill className="w-5 h-5" />
            <span className="text-sm font-semibold">Etapa 6 de 8 - Dosagem</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 h-2 rounded-full transition-all duration-300" style={{ width: '75%' }}></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Qual a dose que você está utilizando atualmente?
          </h2>
          <p className="text-gray-600">
            Selecione a dosagem da sua medicação
          </p>
        </div>

        <div className="space-y-4">
          <RadioGroup value={dose} onValueChange={setDose}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {doses.map((option) => (
                <div
                  key={option.value}
                  className={`flex items-center justify-center space-x-2 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-orange-300 hover:shadow-md ${
                    dose === option.value
                      ? 'border-orange-600 bg-orange-50 shadow-lg'
                      : 'border-gray-200 bg-white'
                  }`}
                  onClick={() => setDose(option.value)}
                >
                  <RadioGroupItem value={option.value} id={`dose-${option.value}`} className="sr-only" />
                  <Label htmlFor={`dose-${option.value}`} className="cursor-pointer text-base font-medium text-center w-full">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>

          {/* Campo para "Outra" */}
          {dose === 'outra' && (
            <div className="mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <Label htmlFor="otherDose" className="text-base font-semibold text-gray-900 mb-2 block">
                Qual dose você está utilizando?
              </Label>
              <Input
                id="otherDose"
                type="text"
                placeholder="Ex: 3,5 mg"
                value={otherDose}
                onChange={(e) => setOtherDose(e.target.value)}
                className="text-lg p-6"
              />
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
