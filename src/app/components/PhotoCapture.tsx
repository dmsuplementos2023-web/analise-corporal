'use client'

import { useState, useRef } from 'react'
import { Camera, ArrowLeft, Check, RotateCcw, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'

interface PhotoCaptureProps {
  onNext: (photos: { frontPhoto: string; sidePhoto: string; backPhoto: string }) => void
  onBack: () => void
}

export default function PhotoCapture({ onNext, onBack }: PhotoCaptureProps) {
  const [currentPhotoType, setCurrentPhotoType] = useState<'front' | 'side' | 'back'>('front')
  const [frontPhoto, setFrontPhoto] = useState<string | null>(null)
  const [sidePhoto, setSidePhoto] = useState<string | null>(null)
  const [backPhoto, setBackPhoto] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = async () => {
      const result = reader.result as string
      
      // Aceita a foto diretamente (sem validação externa)
      if (currentPhotoType === 'front') {
        setFrontPhoto(result)
        toast.success('📸 Foto frontal capturada!', {
          description: 'Agora tire a foto lateral'
        })
        setTimeout(() => {
          setCurrentPhotoType('side')
        }, 500)
      } else if (currentPhotoType === 'side') {
        setSidePhoto(result)
        toast.success('📸 Foto lateral capturada!', {
          description: 'Agora tire a foto de costas'
        })
        setTimeout(() => {
          setCurrentPhotoType('back')
        }, 500)
      } else {
        setBackPhoto(result)
        toast.success('📸 Foto de costas capturada!', {
          description: 'Todas as fotos foram tiradas com sucesso'
        })
      }
    }
    reader.readAsDataURL(file)
  }

  const handleTakePhoto = () => {
    fileInputRef.current?.click()
  }

  const handleRetake = (type: 'front' | 'side' | 'back') => {
    if (type === 'front') {
      setFrontPhoto(null)
      setCurrentPhotoType('front')
      toast.info('🔄 Refazendo foto frontal')
    } else if (type === 'side') {
      setSidePhoto(null)
      setCurrentPhotoType('side')
      toast.info('🔄 Refazendo foto lateral')
    } else {
      setBackPhoto(null)
      setCurrentPhotoType('back')
      toast.info('🔄 Refazendo foto de costas')
    }
    fileInputRef.current?.click()
  }

  const handleNext = () => {
    if (!frontPhoto || !sidePhoto || !backPhoto) {
      toast.error('⚠️ Fotos incompletas', {
        description: 'Por favor, tire as três fotos para continuar'
      })
      return
    }
    
    toast.success('✅ Fotos prontas!', {
      description: 'Iniciando processamento...'
    })
    
    setTimeout(() => {
      onNext({ frontPhoto, sidePhoto, backPhoto })
    }, 500)
  }

  const canProceed = frontPhoto && sidePhoto && backPhoto

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-6xl w-full p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-purple-600 mb-4">
            <Camera className="w-5 h-5" />
            <span className="text-sm font-semibold">Captura de Fotos</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Tire suas fotos
          </h2>
          <p className="text-gray-600">
            Você precisa de 3 fotos: uma frontal, uma lateral e uma de costas
          </p>
        </div>

        {/* Instruções e Exemplo */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-blue-500 rounded-full p-2 flex-shrink-0">
              <Info className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Como tirar as fotos corretamente</h3>
              <p className="text-gray-700 text-sm mb-4">
                Siga estas orientações para garantir a melhor análise possível:
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Instruções Foto Frontal */}
            <div className="bg-white rounded-lg p-5 shadow-sm">
              <h4 className="font-bold text-purple-700 mb-3 flex items-center gap-2">
                <span className="bg-purple-100 text-purple-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                Foto Frontal
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Posicione-se em pé, com os braços relaxados ao lado do corpo</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Câmera na altura dos olhos, capturando corpo inteiro</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Mantenha expressão neutra, olhando para a câmera</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Use fundo neutro e bem iluminado (luz natural é ideal)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Vista roupas justas ou traje de banho para melhor análise</span>
                </li>
              </ul>
            </div>

            {/* Instruções Foto Lateral */}
            <div className="bg-white rounded-lg p-5 shadow-sm">
              <h4 className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                Foto Lateral
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Vire-se completamente de lado (perfil 90°)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Braços relaxados, postura ereta e natural</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Câmera na altura dos olhos, capturando perfil completo</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Mesmas condições de iluminação e fundo da foto frontal</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Certifique-se de que todo o corpo esteja visível</span>
                </li>
              </ul>
            </div>

            {/* Instruções Foto de Costas */}
            <div className="bg-white rounded-lg p-5 shadow-sm">
              <h4 className="font-bold text-green-700 mb-3 flex items-center gap-2">
                <span className="bg-green-100 text-green-700 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">3</span>
                Foto de Costas
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Vire-se completamente de costas para a câmera</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Braços relaxados ao lado do corpo, postura ereta</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Câmera na altura dos olhos, capturando corpo inteiro</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Mesmas condições de iluminação e fundo das outras fotos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Mantenha a cabeça reta, olhando para frente</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Exemplo Visual */}
          <div className="mt-8 bg-white rounded-lg p-6 shadow-sm">
            <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-xl">
              <Camera className="w-6 h-6 text-purple-600" />
              Exemplo de Referência
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-4 border-purple-300 shadow-lg">
                  <img
                    src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/5f5e7f9e-1edd-4390-a7b8-a347abc25f41.png"
                    alt="Foto frontal de referência - pessoa em pé de frente com braços relaxados"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white text-sm font-bold text-center">✓ Foto Frontal Correta</p>
                    <p className="text-white/90 text-xs text-center mt-1">Corpo inteiro visível, postura ereta</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-4 border-blue-300 shadow-lg">
                  <img
                    src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/b5cbf8e5-fb72-4a14-a5d7-5ac2fe20f072.png"
                    alt="Foto lateral de referência - pessoa de lado (perfil 90°) com postura ereta"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white text-sm font-bold text-center">✓ Foto Lateral Correta</p>
                    <p className="text-white/90 text-xs text-center mt-1">Perfil completo, braços relaxados</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-4 border-green-300 shadow-lg">
                  <img
                    src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/689f6a8c-d80f-47bb-9581-d05d5e7bf7ea.png"
                    alt="Foto de costas de referência - pessoa de costas com postura ereta"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white text-sm font-bold text-center">✓ Foto de Costas Correta</p>
                    <p className="text-white/90 text-xs text-center mt-1">Corpo inteiro de costas, centralizado</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 text-center mt-4 bg-blue-50 p-3 rounded-lg">
              💡 <strong>Dica:</strong> Peça ajuda de alguém para tirar as fotos ou use um tripé com timer para melhores resultados
            </p>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Foto Frontal */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-gray-900">1. Foto Frontal</h3>
              {frontPhoto && (
                <span className="flex items-center gap-1 text-green-600 text-sm font-semibold animate-in zoom-in duration-300">
                  <Check className="w-4 h-4" />
                  Concluída
                </span>
              )}
            </div>

            <div
              className={`relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                frontPhoto
                  ? 'border-green-500 shadow-lg shadow-green-100'
                  : currentPhotoType === 'front'
                  ? 'border-purple-500 border-dashed animate-pulse'
                  : 'border-gray-300 border-dashed'
              }`}
            >
              {frontPhoto ? (
                <>
                  <img
                    src={frontPhoto}
                    alt="Foto frontal"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      onClick={() => handleRetake('front')}
                      variant="secondary"
                      size="sm"
                      className="shadow-xl"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Refazer
                    </Button>
                  </div>
                </>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-purple-50 to-blue-50 flex flex-col items-center justify-center p-6">
                  <Camera className="w-16 h-16 text-purple-300 mb-4" />
                  <p className="text-center text-gray-600 text-sm mb-4">
                    Tire uma foto de frente, corpo inteiro
                  </p>
                  {currentPhotoType === 'front' && (
                    <Button
                      onClick={handleTakePhoto}
                      className="bg-purple-600 hover:bg-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Tirar Foto
                    </Button>
                  )}
                </div>
              )}
            </div>

            {!frontPhoto && currentPhotoType !== 'front' && (
              <Button
                onClick={() => {
                  setCurrentPhotoType('front')
                  handleTakePhoto()
                }}
                variant="outline"
                className="w-full"
              >
                <Camera className="w-4 h-4 mr-2" />
                Tirar Foto Frontal
              </Button>
            )}
          </div>

          {/* Foto Lateral */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-gray-900">2. Foto Lateral</h3>
              {sidePhoto && (
                <span className="flex items-center gap-1 text-green-600 text-sm font-semibold animate-in zoom-in duration-300">
                  <Check className="w-4 h-4" />
                  Concluída
                </span>
              )}
            </div>

            <div
              className={`relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                sidePhoto
                  ? 'border-green-500 shadow-lg shadow-green-100'
                  : currentPhotoType === 'side'
                  ? 'border-purple-500 border-dashed animate-pulse'
                  : 'border-gray-300 border-dashed'
              }`}
            >
              {sidePhoto ? (
                <>
                  <img
                    src={sidePhoto}
                    alt="Foto lateral"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      onClick={() => handleRetake('side')}
                      variant="secondary"
                      size="sm"
                      className="shadow-xl"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Refazer
                    </Button>
                  </div>
                </>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-50 to-cyan-50 flex flex-col items-center justify-center p-6">
                  <Camera className="w-16 h-16 text-blue-300 mb-4" />
                  <p className="text-center text-gray-600 text-sm mb-4">
                    Tire uma foto de lado (perfil completo)
                  </p>
                  {currentPhotoType === 'side' && (
                    <Button
                      onClick={handleTakePhoto}
                      className="bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Tirar Foto
                    </Button>
                  )}
                </div>
              )}
            </div>

            {!sidePhoto && currentPhotoType !== 'side' && (
              <Button
                onClick={() => {
                  setCurrentPhotoType('side')
                  handleTakePhoto()
                }}
                variant="outline"
                className="w-full"
                disabled={!frontPhoto}
              >
                <Camera className="w-4 h-4 mr-2" />
                Tirar Foto Lateral
              </Button>
            )}
          </div>

          {/* Foto de Costas */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-gray-900">3. Foto de Costas</h3>
              {backPhoto && (
                <span className="flex items-center gap-1 text-green-600 text-sm font-semibold animate-in zoom-in duration-300">
                  <Check className="w-4 h-4" />
                  Concluída
                </span>
              )}
            </div>

            <div
              className={`relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                backPhoto
                  ? 'border-green-500 shadow-lg shadow-green-100'
                  : currentPhotoType === 'back'
                  ? 'border-purple-500 border-dashed animate-pulse'
                  : 'border-gray-300 border-dashed'
              }`}
            >
              {backPhoto ? (
                <>
                  <img
                    src={backPhoto}
                    alt="Foto de costas"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      onClick={() => handleRetake('back')}
                      variant="secondary"
                      size="sm"
                      className="shadow-xl"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Refazer
                    </Button>
                  </div>
                </>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col items-center justify-center p-6">
                  <Camera className="w-16 h-16 text-green-300 mb-4" />
                  <p className="text-center text-gray-600 text-sm mb-4">
                    Tire uma foto de costas, corpo inteiro
                  </p>
                  {currentPhotoType === 'back' && (
                    <Button
                      onClick={handleTakePhoto}
                      className="bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Tirar Foto
                    </Button>
                  )}
                </div>
              )}
            </div>

            {!backPhoto && currentPhotoType !== 'back' && (
              <Button
                onClick={() => {
                  setCurrentPhotoType('back')
                  handleTakePhoto()
                }}
                variant="outline"
                className="w-full"
                disabled={!frontPhoto || !sidePhoto}
              >
                <Camera className="w-4 h-4 mr-2" />
                Tirar Foto de Costas
              </Button>
            )}
          </div>
        </div>

        {canProceed && (
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 mb-6 animate-in slide-in-from-bottom duration-500">
            <div className="flex items-center gap-3">
              <div className="bg-green-500 rounded-full p-2 animate-bounce">
                <Check className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-green-900">Fotos capturadas com sucesso!</h4>
                <p className="text-green-700 text-sm">
                  Agora vamos processar sua análise corporal completa
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-4">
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
            disabled={!canProceed}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 disabled:hover:scale-100"
          >
            Processar Análise
            <Check className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
