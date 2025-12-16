'use client'

import { useState } from 'react'
import { ArrowRight, ArrowLeft, Calendar as CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { UserData } from '../page'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface FunnelStep8Props {
  userData: UserData
  onNext: (data: Partial<UserData>) => void
  onBack: () => void
}

export default function FunnelStep8({ userData, onNext, onBack }: FunnelStep8Props) {
  const [lastApplication, setLastApplication] = useState(userData.lastApplication || '')
  const [customDate, setCustomDate] = useState<Date | undefined>(
    userData.customApplicationDate ? new Date(userData.customApplicationDate) : undefined
  )

  const handleNext = () => {
    if (!lastApplication) {
      toast.error('⚠️ Campo obrigatório', {
        description: 'Por favor, selecione quando foi sua última aplicação'
      })
      return
    }

    if (lastApplication === 'selecionar-data' && !customDate) {
      toast.error('⚠️ Data não selecionada', {
        description: 'Por favor, selecione uma data no calendário'
      })
      return
    }

    toast.success('✅ Etapa 8 concluída!', {
      description: 'Avançando para captura de fotos...'
    })

    setTimeout(() => {
      onNext({
        lastApplication,
        customApplicationDate: customDate?.toISOString()
      })
    }, 500)
  }

  const applicationOptions = [
    { value: 'hoje', label: 'Hoje' },
    { value: 'ontem', label: 'Ontem' },
    { value: '2-dias', label: 'Há 2 dias' },
    { value: '3-dias', label: 'Há 3 dias' },
    { value: '4-dias', label: 'Há 4 dias' },
    { value: '5-dias', label: 'Há 5 dias' },
    { value: '6-dias', label: 'Há 6 dias' },
    { value: '7-dias', label: 'Há 7 dias' },
    { value: 'selecionar-data', label: 'Selecionar data no calendário' }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-2xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-orange-600 mb-4">
            <CalendarIcon className="w-5 h-5" />
            <span className="text-sm font-semibold">Etapa 8 de 9 - Última Aplicação</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 h-2 rounded-full transition-all duration-300" style={{ width: '88.9%' }}></div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Quando foi sua última aplicação?
          </h2>
          <p className="text-gray-600">
            Informe quando você aplicou a medicação pela última vez
          </p>
        </div>

        <div className="space-y-4">
          <RadioGroup value={lastApplication} onValueChange={setLastApplication}>
            <div className="space-y-3">
              {applicationOptions.map((option) => (
                <div
                  key={option.value}
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-orange-300 hover:shadow-md ${
                    lastApplication === option.value
                      ? 'border-orange-600 bg-orange-50 shadow-lg'
                      : 'border-gray-200 bg-white'
                  }`}
                  onClick={() => setLastApplication(option.value)}
                >
                  <RadioGroupItem value={option.value} id={`app-${option.value}`} />
                  <Label htmlFor={`app-${option.value}`} className="cursor-pointer flex-1 text-base font-medium">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>

          {/* Calendário para seleção de data customizada */}
          {lastApplication === 'selecionar-data' && (
            <div className="mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <Label className="text-base font-semibold text-gray-900 mb-2 block">
                Selecione a data da última aplicação
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal h-14 text-base"
                  >
                    <CalendarIcon className="mr-2 h-5 w-5" />
                    {customDate ? (
                      format(customDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })
                    ) : (
                      <span className="text-gray-500">Clique para selecionar uma data</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={customDate}
                    onSelect={setCustomDate}
                    disabled={(date) => date > new Date() || date < new Date('1900-01-01')}
                    initialFocus
                    locale={ptBR}
                  />
                </PopoverContent>
              </Popover>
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
