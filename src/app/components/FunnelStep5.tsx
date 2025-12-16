'use client'

import { useState } from 'react'
import { ArrowRight, ArrowLeft, Syringe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Input } from '@/components/ui/input'
import { UserData } from '../page'
import { toast } from 'sonner'

interface FunnelStep5Props {
  userData: UserData
  onNext: (data: Partial<UserData>) => void
  onBack: () => void
}

export default function FunnelStep5({ userData, onNext, onBack }: FunnelStep5Props) {
  const [pen, setPen] = useState(userData.pen || '')
  const [otherPen, setOtherPen] = useState(userData.otherPen || '')

  const handleNext = () => {
    if (!pen) {
      toast.error('⚠️ Campo obrigatório', {
        description: 'Por favor, selecione qual caneta você está utilizando'
      })
      return
    }

    if (pen === 'outras' && !otherPen.trim()) {
      toast.error('⚠️ Campo obrigatório', {
        description: 'Por favor, especifique qual caneta você está utilizando'
      })
      return
    }

    toast.success('✅ Etapa 5 concluída!', {
      description: 'Avançando para dosagem...'
    })

    setTimeout(() => {
      onNext({
        pen,
        otherPen: pen === 'outras' ? otherPen : undefined
      })
    }, 500)
  }

  const pens = [
    { value: 'mounjaro', label: 'Mounjaro (Tirzepatida)' },
    { value: 'zepbound', label: 'Zepbound (Tirzepatida)' },
    { value: 'ozempic', label: 'Ozempic (Semaglutida)' },
    { value: 'wegovy', label: 'Wegovy (Semaglutida)' },
    { value: 'saxenda', label: 'Saxenda (Liraglutida)' },
    { value: 'rybelsus', label: 'Rybelsus (Semaglutida Oral)' },
    { value: 'victoza', label: 'Victoza (Liraglutida)' },
    { value: 'outras', label: 'Outras' }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-2xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-orange-600 mb-4">
            <Syringe className="w-5 h-5" />
            <span className="text-sm font-semibold">Etapa 5 de 8 - Medicação</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 h-2 rounded-full transition-all duration-300" style={{ width: '62.5%' }}></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Qual caneta você está utilizando?
          </h2>
          <p className="text-gray-600">
            Principais canetas disponíveis no mercado
          </p>
        </div>

        <div className="space-y-4">
          <RadioGroup value={pen} onValueChange={setPen}>
            <div className="space-y-3">
              {pens.map((option) => (
                <div
                  key={option.value}
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-orange-300 hover:shadow-md ${
                    pen === option.value
                      ? 'border-orange-600 bg-orange-50 shadow-lg'
                      : 'border-gray-200 bg-white'
                  }`}
                  onClick={() => setPen(option.value)}
                >
                  <RadioGroupItem value={option.value} id={`pen-${option.value}`} />
                  <Label htmlFor={`pen-${option.value}`} className="cursor-pointer flex-1 text-base font-medium">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>

          {/* Campo para "Outras" */}
          {pen === 'outras' && (
            <div className="mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <Label htmlFor="otherPen" className="text-base font-semibold text-gray-900 mb-2 block">
                Qual caneta você está utilizando?
              </Label>
              <Input
                id="otherPen"
                type="text"
                placeholder="Digite o nome da caneta"
                value={otherPen}
                onChange={(e) => setOtherPen(e.target.value)}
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
