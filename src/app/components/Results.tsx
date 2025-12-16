'use client'

import { useState } from 'react'
import { ArrowLeft, TrendingUp, TrendingDown, Activity, Flame, Heart, Target, Download, Share2, CheckCircle2, X, Users, MessageCircle, ThumbsUp, Send, Image as ImageIcon, Calendar, Ruler, Camera, RefreshCw, Lock, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { UserData } from '../page'

interface ResultsProps {
  userData: UserData
  onBack: () => void
}

// Tipos para a comunidade
interface CommunityPost {
  id: string
  author: {
    name: string
    avatar: string
    goal: string
  }
  content: string
  image?: string
  likes: number
  comments: number
  timestamp: string
  liked?: boolean
}

// Tipo para histórico de avaliações
interface EvaluationHistory {
  id: string
  date: string
  weight: number
  bodyFatPercentage: number
  fatMass: number
  leanMass: number
  bmr: number
  tdee: number
  measurements: {
    shoulder: string
    chest: string
    arm: string
    waist: string
    abdomen: string
    hip: string
    thigh: string
    calf: string
  }
  frontPhoto?: string
  sidePhoto?: string
  backPhoto?: string
}

export default function Results({ userData, onBack }: ResultsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'recommendations' | 'community' | 'newAnalysis'>('overview')
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null)
  const [newPost, setNewPost] = useState('')
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>([
    {
      id: '1',
      author: {
        name: 'Maria Silva',
        avatar: '👩',
        goal: 'Perder peso'
      },
      content: 'Completei 30 dias seguindo as recomendações! Já perdi 3kg e me sinto muito melhor. A dica de beber mais água fez toda diferença! 💪',
      likes: 24,
      comments: 8,
      timestamp: 'há 2 horas',
      liked: false
    },
    {
      id: '2',
      author: {
        name: 'João Santos',
        avatar: '👨',
        goal: 'Ganhar massa muscular'
      },
      content: 'Alguém mais treinando em casa? Montei uma rotina de 4x na semana e os resultados estão aparecendo! 🏋️',
      likes: 18,
      comments: 12,
      timestamp: 'há 5 horas',
      liked: false
    },
    {
      id: '3',
      author: {
        name: 'Ana Costa',
        avatar: '👩‍🦰',
        goal: 'Definição muscular'
      },
      content: 'Dica: comecei a preparar minhas refeições no domingo e isso facilitou MUITO manter a dieta durante a semana. Quem mais faz meal prep? 🥗',
      likes: 31,
      comments: 15,
      timestamp: 'há 1 dia',
      liked: false
    },
    {
      id: '4',
      author: {
        name: 'Carlos Mendes',
        avatar: '👨‍🦱',
        goal: 'Perder gordura'
      },
      content: 'Pessoal, qual o melhor horário para treinar? Tenho treinado de manhã cedo e me sinto com mais energia o dia todo! ⏰',
      likes: 15,
      comments: 22,
      timestamp: 'há 2 dias',
      liked: false
    }
  ])

  // Estado para medidas corporais
  const [measurements, setMeasurements] = useState({
    shoulder: '',
    chest: '',
    arm: '',
    waist: '',
    abdomen: '',
    hip: '',
    thigh: '',
    calf: ''
  })

  // Estado para nova análise
  const [newWeight, setNewWeight] = useState('')
  const [newFrontPhoto, setNewFrontPhoto] = useState<string | null>(null)
  const [newSidePhoto, setNewSidePhoto] = useState<string | null>(null)
  const [newBackPhoto, setNewBackPhoto] = useState<string | null>(null)

  // Estado para histórico de avaliações
  const [evaluationHistory, setEvaluationHistory] = useState<EvaluationHistory[]>([
    {
      id: '1',
      date: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      weight: userData.weight ?? 0,
      bodyFatPercentage: userData.bodyFatPercentage ?? 0,
      fatMass: userData.fatMass ?? 0,
      leanMass: userData.leanMass ?? 0,
      bmr: userData.bmr ?? 0,
      tdee: userData.tdee ?? 0,
      measurements: {
        shoulder: '',
        chest: '',
        arm: '',
        waist: '',
        abdomen: '',
        hip: '',
        thigh: '',
        calf: ''
      },
      frontPhoto: userData.frontPhoto,
      sidePhoto: userData.sidePhoto,
      backPhoto: userData.backPhoto
    }
  ])

  // Dados calculados com fallback para garantir que sempre mostre valores
  const bodyFatPercentage = userData.bodyFatPercentage ?? 0
  const fatMass = userData.fatMass ?? 0
  const leanMass = userData.leanMass ?? 0
  const bmr = userData.bmr ?? 0
  const tdee = userData.tdee ?? 0

  // Data atual da avaliação
  const evaluationDate = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })

  // Função para calcular dias desde a primeira avaliação
  const getDaysSinceFirstEvaluation = () => {
    if (evaluationHistory.length === 0) return 0
    
    const firstEvaluation = evaluationHistory[evaluationHistory.length - 1]
    const [day, month, year] = firstEvaluation.date.split('/')
    const firstDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
    const today = new Date()
    
    const diffTime = Math.abs(today.getTime() - firstDate.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    return diffDays
  }

  // Verificar se pode fazer nova análise (31 dias desde a primeira)
  const canMakeNewAnalysis = () => {
    return getDaysSinceFirstEvaluation() >= 31
  }

  // Calcular dias restantes para próxima análise
  const getDaysUntilNextAnalysis = () => {
    const daysSince = getDaysSinceFirstEvaluation()
    return Math.max(0, 31 - daysSince)
  }

  // Calcular data de desbloqueio
  const getUnlockDate = () => {
    if (evaluationHistory.length === 0) return ''
    
    const firstEvaluation = evaluationHistory[evaluationHistory.length - 1]
    const [day, month, year] = firstEvaluation.date.split('/')
    const firstDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
    
    const unlockDate = new Date(firstDate)
    unlockDate.setDate(unlockDate.getDate() + 31)
    
    return unlockDate.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
  }

  // Classificação do percentual de gordura
  const getBodyFatClassification = () => {
    const isMale = userData.biologicalSex === 'male'
    
    if (isMale) {
      if (bodyFatPercentage < 6) return { label: 'Essencial', color: 'text-blue-600', bg: 'bg-blue-50' }
      if (bodyFatPercentage < 14) return { label: 'Atlético', color: 'text-green-600', bg: 'bg-green-50' }
      if (bodyFatPercentage < 18) return { label: 'Fitness', color: 'text-emerald-600', bg: 'bg-emerald-50' }
      if (bodyFatPercentage < 25) return { label: 'Aceitável', color: 'text-yellow-600', bg: 'bg-yellow-50' }
      return { label: 'Alto', color: 'text-orange-600', bg: 'bg-orange-50' }
    } else {
      if (bodyFatPercentage < 14) return { label: 'Essencial', color: 'text-blue-600', bg: 'bg-blue-50' }
      if (bodyFatPercentage < 21) return { label: 'Atlético', color: 'text-green-600', bg: 'bg-green-50' }
      if (bodyFatPercentage < 25) return { label: 'Fitness', color: 'text-emerald-600', bg: 'bg-emerald-50' }
      if (bodyFatPercentage < 32) return { label: 'Aceitável', color: 'text-yellow-600', bg: 'bg-yellow-50' }
      return { label: 'Alto', color: 'text-orange-600', bg: 'bg-orange-50' }
    }
  }

  const classification = getBodyFatClassification()

  // Gerar recomendações personalizadas DETALHADAS baseadas nos dados do usuário
  const generateDetailedRecommendations = () => {
    const weight = userData.weight ?? 70
    const goal = userData.goal ?? ''
    const mainConcern = userData.mainConcern ?? ''
    const weeklyFrequency = userData.weeklyFrequency ?? ''
    const practicesActivity = userData.practicesActivity ?? false

    // Cálculos base
    const waterIntake = (weight * 35) / 1000 // 35ml por kg
    const waterIntakeMl = weight * 35

    let proteinMultiplier = 1.6
    if (goal?.toLowerCase().includes('ganhar') || goal?.toLowerCase().includes('massa')) {
      proteinMultiplier = 2.0
    } else if (goal?.toLowerCase().includes('perder') || goal?.toLowerCase().includes('emagrecer')) {
      proteinMultiplier = 2.2
    } else if (goal?.toLowerCase().includes('definir') || goal?.toLowerCase().includes('tonificar')) {
      proteinMultiplier = 1.8
    }
    const proteinIntake = weight * proteinMultiplier

    let calorieTarget = tdee
    let calorieAdjustment = ''
    let weeklyGoal = ''
    
    if (goal?.toLowerCase().includes('perder') || goal?.toLowerCase().includes('emagrecer')) {
      calorieTarget = tdee - 500
      calorieAdjustment = 'déficit de ~500 kcal'
      weeklyGoal = '0,5 kg de gordura por semana'
    } else if (goal?.toLowerCase().includes('ganhar') || goal?.toLowerCase().includes('massa')) {
      calorieTarget = tdee + 300
      calorieAdjustment = 'superávit de ~300 kcal'
      weeklyGoal = '0,3-0,5 kg por semana (60-70% massa magra)'
    } else if (goal?.toLowerCase().includes('manter') || goal?.toLowerCase().includes('definir')) {
      calorieAdjustment = 'manutenção'
      weeklyGoal = 'redução de 1-2% de gordura mantendo massa'
    }

    return {
      waterIntake,
      waterIntakeMl,
      proteinIntake,
      proteinMultiplier,
      calorieTarget,
      calorieAdjustment,
      weeklyGoal,
      weight,
      goal,
      mainConcern,
      weeklyFrequency,
      practicesActivity
    }
  }

  const recommendations = generateDetailedRecommendations()

  // URL da imagem de classificação - mesma para ambos os sexos
  const getClassificationImageUrl = () => {
    return 'https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/4523e5cc-fc4e-41aa-a7ba-c0b140f52b9c.png'
  }

  // Funções da comunidade
  const handleLikePost = (postId: string) => {
    setCommunityPosts(posts => 
      posts.map(post => 
        post.id === postId 
          ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
          : post
      )
    )
  }

  const handleCreatePost = () => {
    if (newPost.trim()) {
      const post: CommunityPost = {
        id: Date.now().toString(),
        author: {
          name: 'Você',
          avatar: userData.biologicalSex === 'male' ? '👨' : '👩',
          goal: userData.goal || 'Meu objetivo'
        },
        content: newPost,
        likes: 0,
        comments: 0,
        timestamp: 'agora',
        liked: false
      }
      setCommunityPosts([post, ...communityPosts])
      setNewPost('')
    }
  }

  const handleMeasurementChange = (field: keyof typeof measurements, value: string) => {
    setMeasurements(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // Função para capturar foto
  const handlePhotoCapture = (type: 'front' | 'side' | 'back') => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.capture = 'environment'
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (event) => {
          const imageUrl = event.target?.result as string
          if (type === 'front') setNewFrontPhoto(imageUrl)
          if (type === 'side') setNewSidePhoto(imageUrl)
          if (type === 'back') setNewBackPhoto(imageUrl)
        }
        reader.readAsDataURL(file)
      }
    }
    
    input.click()
  }

  // Função para processar nova análise
  const handleNewAnalysis = () => {
    if (!newWeight || !newFrontPhoto || !newSidePhoto || !newBackPhoto) {
      alert('Por favor, preencha o peso e tire todas as 3 fotos antes de continuar.')
      return
    }

    // Aqui você faria a chamada para a API de análise
    // Por enquanto, vamos simular os resultados
    const weight = parseFloat(newWeight)
    const newEvaluation: EvaluationHistory = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      weight: weight,
      bodyFatPercentage: bodyFatPercentage - 2, // Simulação de progresso
      fatMass: (weight * (bodyFatPercentage - 2)) / 100,
      leanMass: weight - (weight * (bodyFatPercentage - 2)) / 100,
      bmr: bmr + 50, // Simulação
      tdee: tdee + 50, // Simulação
      measurements: { ...measurements },
      frontPhoto: newFrontPhoto,
      sidePhoto: newSidePhoto,
      backPhoto: newBackPhoto
    }

    setEvaluationHistory([newEvaluation, ...evaluationHistory])
    
    // Limpar formulário
    setNewWeight('')
    setNewFrontPhoto(null)
    setNewSidePhoto(null)
    setNewBackPhoto(null)
    
    // Ir para aba de histórico
    setActiveTab('details')
    
    alert('Nova análise concluída! Veja o comparativo no Histórico de Evolução.')
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-in fade-in duration-500">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <CheckCircle2 className="w-4 h-4" />
            Análise Completa
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Seus Resultados
          </h1>
          <p className="text-xl text-gray-100 font-semibold max-w-2xl mx-auto">
            Análise corporal completa baseada em seus dados e fotos
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <Button
            onClick={() => setActiveTab('overview')}
            variant={activeTab === 'overview' ? 'default' : 'outline'}
            className={activeTab === 'overview' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : ''}
          >
            1. Visão Geral
          </Button>
          <Button
            onClick={() => setActiveTab('recommendations')}
            variant={activeTab === 'recommendations' ? 'default' : 'outline'}
            className={activeTab === 'recommendations' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : ''}
          >
            2. Recomendações
          </Button>
          <Button
            onClick={() => setActiveTab('details')}
            variant={activeTab === 'details' ? 'default' : 'outline'}
            className={activeTab === 'details' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : ''}
          >
            3. Histórico de evolução
          </Button>
          <Button
            onClick={() => setActiveTab('newAnalysis')}
            variant={activeTab === 'newAnalysis' ? 'default' : 'outline'}
            className={activeTab === 'newAnalysis' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : ''}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            4. Fazer nova análise
          </Button>
          <Button
            onClick={() => setActiveTab('community')}
            variant={activeTab === 'community' ? 'default' : 'outline'}
            className={activeTab === 'community' ? 'bg-gradient-to-r from-purple-600 to-pink-600' : ''}
          >
            <Users className="w-4 h-4 mr-2" />
            Comunidade
          </Button>
        </div>

        {/* Visão Geral */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            {/* Métrica Principal */}
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
              <div className="text-center">
                <p className="text-gray-600 mb-2">Percentual de Gordura Corporal</p>
                <div className="text-6xl font-bold text-purple-600 mb-4">
                  {bodyFatPercentage > 0 ? bodyFatPercentage.toFixed(1) : '0.0'}%
                </div>
                <div className={`inline-flex items-center gap-2 ${classification.bg} ${classification.color} px-4 py-2 rounded-full font-semibold mb-6`}>
                  {classification.label}
                </div>
                
                {/* Imagem de Classificação - mesma para ambos os sexos */}
                <div className="mt-6">
                  <p className="text-sm text-gray-600 mb-3 font-semibold">Tabela de Classificação</p>
                  <img 
                    src={getClassificationImageUrl()}
                    alt="Classificação de percentual de gordura"
                    className="w-full mx-auto rounded-lg shadow-lg border-2 border-purple-200 cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => setFullscreenImage(getClassificationImageUrl())}
                  />
                  <p className="text-xs text-gray-500 mt-2">Clique na imagem para ampliar</p>
                </div>
              </div>
            </Card>

            {/* Grid de Métricas */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <TrendingDown className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Massa Gorda</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {fatMass > 0 ? fatMass.toFixed(1) : '0.0'} kg
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Massa Magra</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {leanMass > 0 ? leanMass.toFixed(1) : '0.0'} kg
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Heart className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">TMB</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {bmr > 0 ? bmr.toFixed(0) : '0'} kcal
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Flame className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">TDEE</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {tdee > 0 ? tdee.toFixed(0) : '0'} kcal
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Entenda suas Métricas */}
            <Card className="p-6 bg-blue-50 border-2 border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Entenda suas Métricas</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-900 mb-1">TMB (Taxa Metabólica Basal)</p>
                  <p className="text-sm text-gray-700">
                    É a quantidade de calorias que seu corpo queima em repouso absoluto. Representa a energia necessária para manter funções vitais como respiração, circulação e temperatura corporal.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">TDEE (Gasto Energético Diário Total)</p>
                  <p className="text-sm text-gray-700">
                    É a quantidade total de calorias que você queima por dia, incluindo atividades físicas e movimentos do dia a dia. Use este valor como referência para seu plano alimentar.
                  </p>
                </div>
              </div>
            </Card>

            {/* Análise */}
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-600" />
                Análise Corporal
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {userData.analysis || 'Sua análise corporal foi processada com sucesso. Os dados acima representam sua composição corporal atual baseada nas informações fornecidas e nas fotos capturadas.'}
              </p>
            </Card>
          </div>
        )}

        {/* Recomendações DETALHADAS */}
        {activeTab === 'recommendations' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
              <h2 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                <Target className="w-8 h-8 text-purple-600" />
                🔎 Recomendações Personalizadas
              </h2>
              <p className="text-gray-600 mb-6">Versão Aprimorada - Baseada em seus dados e objetivos</p>
            </Card>

            {/* 1. Hidratação */}
            <Card className="p-6 border-l-4 border-blue-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">💧 Hidratação diária</h3>
              <div className="space-y-3">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-xl font-bold text-blue-700 mb-1">
                    Beba {recommendations.waterIntake.toFixed(1)} litros de água por dia
                  </p>
                  <p className="text-sm text-gray-600">
                    ({recommendations.waterIntakeMl.toFixed(0)} ml = {recommendations.weight} kg × 35 ml)
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold text-lg">👉</span>
                  <p className="text-gray-700 leading-relaxed">
                    Distribua ao longo do dia. Boa hidratação melhora desempenho, saciedade e metabolismo.
                  </p>
                </div>
              </div>
            </Card>

            {/* 2. Proteína */}
            <Card className="p-6 border-l-4 border-red-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🥩 Proteína diária (ponto-chave)</h3>
              <div className="space-y-4">
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="text-xl font-bold text-red-700 mb-1">
                    Meta: {recommendations.proteinIntake.toFixed(0)} g de proteína por dia
                  </p>
                  <p className="text-sm text-gray-600">
                    ({recommendations.weight} kg × {recommendations.proteinMultiplier} g/kg — estratégia focada em {recommendations.goal?.toLowerCase() || 'seu objetivo'})
                  </p>
                </div>

                <div>
                  <p className="font-bold text-gray-900 mb-3">📌 Equivalências práticas de proteína:</p>
                  <p className="text-sm text-gray-600 mb-3">Use essas referências para montar suas refeições:</p>
                  
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-800">🥩 Carne vermelha magra (100 g) → <span className="font-bold">~26 g de proteína</span></p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-800">🍗 Peito de frango (100 g) → <span className="font-bold">~31 g de proteína</span></p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-800">🥚 1 ovo inteiro → <span className="font-bold">~6 g de proteína</span></p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-800">🧀 Queijo (30 g) → <span className="font-bold">~7 g de proteína</span></p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-800">🥛 Iogurte natural (200 ml) → <span className="font-bold">~8 g de proteína</span></p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-800">🥛 Leite (200 ml) → <span className="font-bold">~6 g de proteína</span></p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg md:col-span-2">
                      <p className="text-gray-800">💪 Whey protein (30 g) → <span className="font-bold">~20 g de proteína</span></p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2 bg-purple-50 p-4 rounded-lg">
                  <span className="text-purple-600 font-bold text-lg">👉</span>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Exemplo prático:</p>
                    <p className="text-gray-700 leading-relaxed">
                      {(() => {
                        const proteinGoal = recommendations.proteinIntake
                        const wheyProtein = 20
                        const remainingProtein = proteinGoal - wheyProtein
                        const meal1 = Math.round(remainingProtein * 0.30)
                        const meal2 = Math.round(remainingProtein * 0.30)
                        const meal3 = Math.round(remainingProtein * 0.20)
                        const meal4 = Math.round(remainingProtein * 0.20)
                        
                        return `2 refeições com ${meal1}–${meal1 + 5} g + 2 refeições com ${meal3}–${meal3 + 5} g + 1 whey (${wheyProtein} g) já te colocam muito próximo da meta diária.`
                      })()}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* 3. Meta Calórica */}
            <Card className="p-6 border-l-4 border-orange-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🎯 Meta calórica</h3>
              <div className="space-y-3">
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-xl font-bold text-orange-700 mb-1">
                    {recommendations.calorieTarget.toFixed(0)} kcal por dia
                  </p>
                  <p className="text-sm text-gray-600">
                    ({recommendations.calorieAdjustment})
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold text-lg">➡️</span>
                  <p className="text-gray-700 leading-relaxed">
                    {recommendations.weeklyGoal && `${recommendations.weeklyGoal} - `}
                    {recommendations.goal?.toLowerCase().includes('perder') && 'Déficit suficiente para perda média de 0,5 kg de gordura por semana, sem comprometer massa muscular.'}
                    {recommendations.goal?.toLowerCase().includes('ganhar') && 'Superávit controlado para ganho muscular com mínimo acúmulo de gordura.'}
                    {recommendations.goal?.toLowerCase().includes('definir') && 'Manutenção calórica focada em recomposição corporal e definição muscular.'}
                  </p>
                </div>
              </div>
            </Card>

            {/* 4. Treinamento */}
            <Card className="p-6 border-l-4 border-green-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🏋️ Treinamento</h3>
              <div className="space-y-3">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-lg font-bold text-green-700 mb-2">Frequência ideal: 5–6x por semana</p>
                  <p className="font-semibold text-gray-900 mb-2">Sugestões eficientes:</p>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Divisão ABCDE</li>
                    <li>• Ou Push / Pull / Legs (2x na semana)</li>
                  </ul>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold text-lg">👉</span>
                  <p className="text-gray-700 leading-relaxed">
                    Priorize treino resistido para preservar massa magra durante o déficit calórico.
                  </p>
                </div>
              </div>
            </Card>

            {/* 5. Cardio */}
            <Card className="p-6 border-l-4 border-yellow-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">⚡ Cardio estratégico</h3>
              <div className="space-y-3">
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-lg font-bold text-yellow-700 mb-2">150 minutos por semana de cardio moderado</p>
                  <p className="font-semibold text-gray-900 mb-2">Pode ser:</p>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Caminhada acelerada</li>
                    <li>• Bicicleta</li>
                    <li>• Elíptico</li>
                  </ul>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold text-lg">👉</span>
                  <p className="text-gray-700 leading-relaxed">
                    Pode ser dividido em 20–30 min, 5x/semana.
                  </p>
                </div>
              </div>
            </Card>

            {/* 6. Sono */}
            <Card className="p-6 border-l-4 border-indigo-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">😴 Sono</h3>
              <div className="space-y-3">
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <p className="text-lg font-bold text-indigo-700 mb-2">Durma 7–8 horas por noite</p>
                  <p className="font-semibold text-gray-900 mb-2">📌 Sono inadequado:</p>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Aumenta cortisol</li>
                    <li>• Reduz recuperação</li>
                    <li>• Dificulta perda de gordura</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* 7. Organização das Refeições */}
            <Card className="p-6 border-l-4 border-pink-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">⏰ Organização das refeições</h3>
              <div className="space-y-3">
                <div className="bg-pink-50 p-4 rounded-lg">
                  <p className="text-lg font-bold text-pink-700 mb-2">4–5 refeições ao dia</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold text-lg">👉</span>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Ajuda a:</p>
                    <ul className="space-y-1 text-gray-700">
                      <li>• Controlar fome</li>
                      <li>• Facilitar ingestão de proteína</li>
                      <li>• Manter energia ao longo do dia</li>
                    </ul>
                    <p className="text-sm text-gray-600 mt-2 italic">
                      (Não é obrigatório, mas é funcional para a maioria das pessoas.)
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* 8. Meta de 30 dias */}
            <Card className="p-6 border-l-4 border-emerald-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">📊 Meta de 30 dias</h3>
              <div className="space-y-3">
                <div className="bg-emerald-50 p-4 rounded-lg">
                  <p className="text-lg font-bold text-emerald-700">
                    {recommendations.goal?.toLowerCase().includes('perder') && 'Perder ~2,0 kg de gordura corporal'}
                    {recommendations.goal?.toLowerCase().includes('ganhar') && 'Ganhar 1-1,5 kg (sendo 60-70% massa magra)'}
                    {recommendations.goal?.toLowerCase().includes('definir') && 'Reduzir 1-2% de gordura corporal mantendo massa'}
                    {!recommendations.goal && 'Estabelecer rotina consistente e ver primeiros resultados'}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    (0,5 kg/semana = ritmo saudável e sustentável)
                  </p>
                </div>
              </div>
            </Card>

            {/* 9. Estratégia Principal */}
            <Card className="p-6 bg-gradient-to-br from-purple-100 to-pink-100 border-2 border-purple-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">⚠️ Estratégia principal</h3>
              <div className="bg-white/70 p-4 rounded-lg">
                <p className="text-gray-800 leading-relaxed">
                  {recommendations.goal?.toLowerCase().includes('perder') && (
                    <span className="font-semibold">
                      Para foco em gordura corporal:<br/>
                      Déficit calórico moderado + treino resistido + ingestão alta de proteína + cardio estruturado
                    </span>
                  )}
                  {recommendations.goal?.toLowerCase().includes('ganhar') && (
                    <span className="font-semibold">
                      Para ganho de massa muscular:<br/>
                      Superávit calórico controlado + treino resistido progressivo + proteína alta + descanso adequado
                    </span>
                  )}
                  {recommendations.goal?.toLowerCase().includes('definir') && (
                    <span className="font-semibold">
                      Para definição muscular:<br/>
                      Manutenção calórica + treino resistido + proteína alta + cardio moderado + consistência
                    </span>
                  )}
                </p>
              </div>
            </Card>

            {/* 10. Próximos Passos */}
            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🚀 Próximos Passos</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Comece aplicando 2–3 recomendações ainda esta semana
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Monitore semanalmente: peso, medidas e fotos
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Refaça a análise em 30 dias para ajustar as estratégias conforme sua resposta corporal
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Histórico de evolução */}
        {activeTab === 'details' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            {/* Header do Histórico */}
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-8 h-8 text-purple-600" />
                <h2 className="text-3xl font-bold text-gray-900">Histórico de evolução</h2>
              </div>
              <p className="text-gray-600">Acompanhe sua evolução ao longo do tempo</p>
            </Card>

            {/* Comparativo de Avaliações */}
            {evaluationHistory.length > 1 && (
              <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  Comparativo de Evolução
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Primeira Avaliação */}
                  <div className="bg-white/70 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-3">Primeira Avaliação - {evaluationHistory[evaluationHistory.length - 1].date}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Peso:</span>
                        <span className="font-bold">{evaluationHistory[evaluationHistory.length - 1].weight} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Gordura:</span>
                        <span className="font-bold">{evaluationHistory[evaluationHistory.length - 1].bodyFatPercentage.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Massa Gorda:</span>
                        <span className="font-bold">{evaluationHistory[evaluationHistory.length - 1].fatMass.toFixed(1)} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Massa Magra:</span>
                        <span className="font-bold">{evaluationHistory[evaluationHistory.length - 1].leanMass.toFixed(1)} kg</span>
                      </div>
                    </div>
                  </div>

                  {/* Última Avaliação */}
                  <div className="bg-white/70 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-3">Última Avaliação - {evaluationHistory[0].date}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Peso:</span>
                        <span className="font-bold">{evaluationHistory[0].weight} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Gordura:</span>
                        <span className="font-bold">{evaluationHistory[0].bodyFatPercentage.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Massa Gorda:</span>
                        <span className="font-bold">{evaluationHistory[0].fatMass.toFixed(1)} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Massa Magra:</span>
                        <span className="font-bold">{evaluationHistory[0].leanMass.toFixed(1)} kg</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Diferenças */}
                <div className="mt-6 p-4 bg-white/70 rounded-lg">
                  <p className="font-bold text-gray-900 mb-3">📊 Progresso Total:</p>
                  <div className="grid md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-1">Peso</p>
                      <p className={`text-lg font-bold ${
                        evaluationHistory[0].weight - evaluationHistory[evaluationHistory.length - 1].weight < 0 
                          ? 'text-green-600' 
                          : 'text-red-600'
                      }`}>
                        {(evaluationHistory[0].weight - evaluationHistory[evaluationHistory.length - 1].weight).toFixed(1)} kg
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-1">Gordura</p>
                      <p className={`text-lg font-bold ${
                        evaluationHistory[0].bodyFatPercentage - evaluationHistory[evaluationHistory.length - 1].bodyFatPercentage < 0 
                          ? 'text-green-600' 
                          : 'text-red-600'
                      }`}>
                        {(evaluationHistory[0].bodyFatPercentage - evaluationHistory[evaluationHistory.length - 1].bodyFatPercentage).toFixed(1)}%
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-1">Massa Gorda</p>
                      <p className={`text-lg font-bold ${
                        evaluationHistory[0].fatMass - evaluationHistory[evaluationHistory.length - 1].fatMass < 0 
                          ? 'text-green-600' 
                          : 'text-red-600'
                      }`}>
                        {(evaluationHistory[0].fatMass - evaluationHistory[evaluationHistory.length - 1].fatMass).toFixed(1)} kg
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-1">Massa Magra</p>
                      <p className={`text-lg font-bold ${
                        evaluationHistory[0].leanMass - evaluationHistory[evaluationHistory.length - 1].leanMass > 0 
                          ? 'text-green-600' 
                          : 'text-red-600'
                      }`}>
                        {(evaluationHistory[0].leanMass - evaluationHistory[evaluationHistory.length - 1].leanMass).toFixed(1)} kg
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Lista de Avaliações */}
            <div className="space-y-4">
              {evaluationHistory.map((evaluation, index) => (
                <Card key={evaluation.id} className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-600 p-3 rounded-full">
                        <Calendar className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Avaliação {evaluationHistory.length - index}</p>
                        <p className="text-xl font-bold text-gray-900">{evaluation.date}</p>
                      </div>
                    </div>
                    {index === 0 && (
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                        Mais recente
                      </span>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Peso</p>
                      <p className="text-xl font-bold text-gray-900">{evaluation.weight} kg</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Gordura Corporal</p>
                      <p className="text-xl font-bold text-gray-900">{evaluation.bodyFatPercentage.toFixed(1)}%</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Massa Gorda</p>
                      <p className="text-xl font-bold text-gray-900">{evaluation.fatMass.toFixed(1)} kg</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Massa Magra</p>
                      <p className="text-xl font-bold text-gray-900">{evaluation.leanMass.toFixed(1)} kg</p>
                    </div>
                  </div>

                  {/* Medidas Corporais */}
                  {(evaluation.measurements.shoulder || evaluation.measurements.chest || 
                    evaluation.measurements.arm || evaluation.measurements.waist ||
                    evaluation.measurements.abdomen || evaluation.measurements.hip ||
                    evaluation.measurements.thigh || evaluation.measurements.calf) && (
                    <div className="mb-6">
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Ruler className="w-5 h-5 text-orange-600" />
                        Medidas Corporais
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {evaluation.measurements.shoulder && (
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600">Ombro</p>
                            <p className="font-bold text-gray-900">{evaluation.measurements.shoulder} cm</p>
                          </div>
                        )}
                        {evaluation.measurements.chest && (
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600">Peito</p>
                            <p className="font-bold text-gray-900">{evaluation.measurements.chest} cm</p>
                          </div>
                        )}
                        {evaluation.measurements.arm && (
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600">Braço</p>
                            <p className="font-bold text-gray-900">{evaluation.measurements.arm} cm</p>
                          </div>
                        )}
                        {evaluation.measurements.waist && (
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600">Cintura</p>
                            <p className="font-bold text-gray-900">{evaluation.measurements.waist} cm</p>
                          </div>
                        )}
                        {evaluation.measurements.abdomen && (
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600">Abdômen</p>
                            <p className="font-bold text-gray-900">{evaluation.measurements.abdomen} cm</p>
                          </div>
                        )}
                        {evaluation.measurements.hip && (
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600">Quadril</p>
                            <p className="font-bold text-gray-900">{evaluation.measurements.hip} cm</p>
                          </div>
                        )}
                        {evaluation.measurements.thigh && (
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600">Coxa</p>
                            <p className="font-bold text-gray-900">{evaluation.measurements.thigh} cm</p>
                          </div>
                        )}
                        {evaluation.measurements.calf && (
                          <div className="bg-orange-50 p-3 rounded-lg">
                            <p className="text-xs text-gray-600">Panturrilha</p>
                            <p className="font-bold text-gray-900">{evaluation.measurements.calf} cm</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Fotos */}
                  {(evaluation.frontPhoto || evaluation.sidePhoto || evaluation.backPhoto) && (
                    <div>
                      <h4 className="font-bold text-gray-900 mb-3">Fotos da Avaliação</h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        {evaluation.frontPhoto && (
                          <div>
                            <p className="text-xs text-gray-600 mb-2">Frontal</p>
                            <img
                              src={evaluation.frontPhoto}
                              alt="Foto frontal"
                              className="w-full rounded-lg border-2 border-gray-200 cursor-pointer hover:opacity-90 transition-opacity"
                              onClick={() => setFullscreenImage(evaluation.frontPhoto!)}
                            />
                          </div>
                        )}
                        {evaluation.sidePhoto && (
                          <div>
                            <p className="text-xs text-gray-600 mb-2">Lateral</p>
                            <img
                              src={evaluation.sidePhoto}
                              alt="Foto lateral"
                              className="w-full rounded-lg border-2 border-gray-200 cursor-pointer hover:opacity-90 transition-opacity"
                              onClick={() => setFullscreenImage(evaluation.sidePhoto!)}
                            />
                          </div>
                        )}
                        {evaluation.backPhoto && (
                          <div>
                            <p className="text-xs text-gray-600 mb-2">Costas</p>
                            <img
                              src={evaluation.backPhoto}
                              alt="Foto de costas"
                              className="w-full rounded-lg border-2 border-gray-200 cursor-pointer hover:opacity-90 transition-opacity"
                              onClick={() => setFullscreenImage(evaluation.backPhoto!)}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {/* Próxima Avaliação */}
            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-600 p-3 rounded-full">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Próxima Avaliação Recomendada</h3>
                  <p className="text-sm text-gray-600">Agende sua próxima avaliação para comparar resultados</p>
                </div>
              </div>
              <div className="bg-white/70 p-4 rounded-lg">
                <p className="text-lg font-bold text-green-700 mb-2">
                  📅 Recomendado: {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
                <p className="text-sm text-gray-700">
                  (30 dias a partir de hoje - tempo ideal para ver resultados significativos)
                </p>
              </div>
            </Card>
          </div>
        )}

        {/* Nova Análise */}
        {activeTab === 'newAnalysis' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            {/* Header */}
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
              <div className="flex items-center gap-3 mb-2">
                <RefreshCw className="w-8 h-8 text-purple-600" />
                <h2 className="text-3xl font-bold text-gray-900">Fazer Nova Análise</h2>
              </div>
              <p className="text-gray-600">Atualize seu peso e tire novas fotos para acompanhar sua evolução</p>
            </Card>

            {/* Verificar se pode fazer nova análise */}
            {!canMakeNewAnalysis() ? (
              <Card className="p-8 bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-300">
                <div className="text-center">
                  <div className="bg-orange-500 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                    <Lock className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Nova Análise Bloqueada
                  </h3>
                  <p className="text-lg text-gray-700 mb-6">
                    Para garantir resultados significativos e uma comparação precisa, você poderá fazer uma nova análise após <span className="font-bold text-orange-600">31 dias</span> da sua primeira avaliação.
                  </p>
                  
                  <div className="bg-white/70 p-6 rounded-lg mb-6">
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <Clock className="w-8 h-8 text-orange-600" />
                      <div>
                        <p className="text-sm text-gray-600">Tempo restante</p>
                        <p className="text-4xl font-bold text-orange-600">
                          {getDaysUntilNextAnalysis()} {getDaysUntilNextAnalysis() === 1 ? 'dia' : 'dias'}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Próxima análise disponível em: <span className="font-bold text-gray-900">{getUnlockDate()}</span>
                    </p>
                  </div>

                  <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-left">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-600" />
                      Por que esperar 31 dias?
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>• <strong>Mudanças reais:</strong> Seu corpo precisa de tempo para mostrar alterações significativas na composição corporal</li>
                      <li>• <strong>Comparação precisa:</strong> Resultados muito próximos podem não refletir o progresso real</li>
                      <li>• <strong>Motivação sustentável:</strong> Ver mudanças concretas mantém você motivado na jornada</li>
                      <li>• <strong>Economia:</strong> Evita gastos desnecessários com análises frequentes sem mudanças significativas</li>
                    </ul>
                  </div>

                  <div className="mt-6 bg-green-50 border-2 border-green-200 rounded-lg p-6 text-left">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      Enquanto isso, continue focado:
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>• Siga as recomendações personalizadas da sua análise atual</li>
                      <li>• Monitore seu peso semanalmente (variações normais: 0,5-1kg)</li>
                      <li>• Tire fotos semanais para acompanhar mudanças visuais</li>
                      <li>• Mantenha consistência na alimentação e treino</li>
                      <li>• Participe da comunidade para trocar experiências</li>
                    </ul>
                  </div>
                </div>
              </Card>
            ) : (
              <>
                {/* Formulário de Nova Análise */}
                <Card className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Dados da Nova Avaliação</h3>
                  
                  {/* Peso Atual */}
                  <div className="mb-6">
                    <label className="text-sm font-semibold text-gray-700 mb-2 block">
                      Peso Atual (kg) *
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={newWeight}
                      onChange={(e) => setNewWeight(e.target.value)}
                      placeholder="Ex: 75.5"
                      className="w-full p-4 border-2 border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none text-lg"
                    />
                  </div>

                  {/* Medidas Corporais */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Ruler className="w-5 h-5 text-orange-600" />
                      Medidas Corporais (opcional)
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Ombro (cm)</label>
                        <input
                          type="number"
                          value={measurements.shoulder}
                          onChange={(e) => handleMeasurementChange('shoulder', e.target.value)}
                          placeholder="Ex: 110"
                          className="w-full p-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Peito (cm)</label>
                        <input
                          type="number"
                          value={measurements.chest}
                          onChange={(e) => handleMeasurementChange('chest', e.target.value)}
                          placeholder="Ex: 95"
                          className="w-full p-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Braço (cm)</label>
                        <input
                          type="number"
                          value={measurements.arm}
                          onChange={(e) => handleMeasurementChange('arm', e.target.value)}
                          placeholder="Ex: 35"
                          className="w-full p-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Cintura (cm)</label>
                        <input
                          type="number"
                          value={measurements.waist}
                          onChange={(e) => handleMeasurementChange('waist', e.target.value)}
                          placeholder="Ex: 80"
                          className="w-full p-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Abdômen (cm)</label>
                        <input
                          type="number"
                          value={measurements.abdomen}
                          onChange={(e) => handleMeasurementChange('abdomen', e.target.value)}
                          placeholder="Ex: 85"
                          className="w-full p-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Quadril (cm)</label>
                        <input
                          type="number"
                          value={measurements.hip}
                          onChange={(e) => handleMeasurementChange('hip', e.target.value)}
                          placeholder="Ex: 95"
                          className="w-full p-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Coxa (cm)</label>
                        <input
                          type="number"
                          value={measurements.thigh}
                          onChange={(e) => handleMeasurementChange('thigh', e.target.value)}
                          placeholder="Ex: 55"
                          className="w-full p-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Panturrilha (cm)</label>
                        <input
                          type="number"
                          value={measurements.calf}
                          onChange={(e) => handleMeasurementChange('calf', e.target.value)}
                          placeholder="Ex: 38"
                          className="w-full p-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Fotos */}
                  <div>
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Camera className="w-5 h-5 text-purple-600" />
                      Novas Fotos *
                    </h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Tire 3 fotos nas mesmas condições da avaliação anterior para melhor comparação
                    </p>

                    <div className="grid md:grid-cols-3 gap-4">
                      {/* Foto Frontal */}
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Foto Frontal</label>
                        {newFrontPhoto ? (
                          <div className="relative">
                            <img
                              src={newFrontPhoto}
                              alt="Foto frontal"
                              className="w-full rounded-lg border-2 border-purple-200"
                            />
                            <button
                              onClick={() => setNewFrontPhoto(null)}
                              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handlePhotoCapture('front')}
                            className="w-full h-48 border-2 border-dashed border-purple-300 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-purple-500 hover:bg-purple-50 transition-colors"
                          >
                            <Camera className="w-8 h-8 text-purple-600" />
                            <span className="text-sm text-gray-600">Tirar Foto</span>
                          </button>
                        )}
                      </div>

                      {/* Foto Lateral */}
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Foto Lateral</label>
                        {newSidePhoto ? (
                          <div className="relative">
                            <img
                              src={newSidePhoto}
                              alt="Foto lateral"
                              className="w-full rounded-lg border-2 border-purple-200"
                            />
                            <button
                              onClick={() => setNewSidePhoto(null)}
                              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handlePhotoCapture('side')}
                            className="w-full h-48 border-2 border-dashed border-purple-300 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-purple-500 hover:bg-purple-50 transition-colors"
                          >
                            <Camera className="w-8 h-8 text-purple-600" />
                            <span className="text-sm text-gray-600">Tirar Foto</span>
                          </button>
                        )}
                      </div>

                      {/* Foto de Costas */}
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">Foto de Costas</label>
                        {newBackPhoto ? (
                          <div className="relative">
                            <img
                              src={newBackPhoto}
                              alt="Foto de costas"
                              className="w-full rounded-lg border-2 border-purple-200"
                            />
                            <button
                              onClick={() => setNewBackPhoto(null)}
                              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handlePhotoCapture('back')}
                            className="w-full h-48 border-2 border-dashed border-purple-300 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-purple-500 hover:bg-purple-50 transition-colors"
                          >
                            <Camera className="w-8 h-8 text-purple-600" />
                            <span className="text-sm text-gray-600">Tirar Foto</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Botão de Processar */}
                  <div className="mt-8">
                    <Button
                      onClick={handleNewAnalysis}
                      disabled={!newWeight || !newFrontPhoto || !newSidePhoto || !newBackPhoto}
                      size="lg"
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <RefreshCw className="w-5 h-5 mr-2" />
                      Processar Nova Análise
                    </Button>
                    <p className="text-sm text-gray-600 text-center mt-3">
                      * Campos obrigatórios: Peso e 3 fotos
                    </p>
                  </div>
                </Card>

                {/* Dicas */}
                <Card className="p-6 bg-blue-50 border-2 border-blue-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">💡 Dicas para melhor comparação</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Tire as fotos no mesmo horário do dia (preferencialmente pela manhã)</li>
                    <li>• Use as mesmas roupas ou roupas similares</li>
                    <li>• Tire as fotos no mesmo local e com a mesma iluminação</li>
                    <li>• Mantenha a mesma distância da câmera</li>
                    <li>• Faça as medidas corporais sempre no mesmo horário</li>
                  </ul>
                </Card>
              </>
            )}
          </div>
        )}

        {/* Comunidade */}
        {activeTab === 'community' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            {/* Header da Comunidade */}
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-600 p-3 rounded-full">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Comunidade Ativa</h3>
                  <p className="text-gray-600">Conecte-se com pessoas que compartilham seus objetivos</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-600">1.2k+</p>
                  <p className="text-sm text-gray-600">Membros Ativos</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-pink-600">350+</p>
                  <p className="text-sm text-gray-600">Posts Hoje</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-emerald-600">98%</p>
                  <p className="text-sm text-gray-600">Satisfação</p>
                </div>
              </div>
            </Card>

            {/* Criar Post */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Compartilhe sua jornada</h4>
              <div className="space-y-3">
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder="Como está sua evolução? Compartilhe dicas, conquistas ou tire dúvidas..."
                  className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none resize-none"
                  rows={4}
                />
                <div className="flex justify-between items-center">
                  <Button variant="outline" size="sm" className="gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Adicionar Foto
                  </Button>
                  <Button 
                    onClick={handleCreatePost}
                    disabled={!newPost.trim()}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Publicar
                  </Button>
                </div>
              </div>
            </Card>

            {/* Feed de Posts */}
            <div className="space-y-4">
              {communityPosts.map((post) => (
                <Card key={post.id} className="p-6 hover:shadow-lg transition-shadow">
                  {/* Cabeçalho do Post */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-4xl">{post.author.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{post.author.name}</h4>
                        <span className="text-xs text-gray-500">• {post.timestamp}</span>
                      </div>
                      <p className="text-sm text-purple-600 font-medium">{post.author.goal}</p>
                    </div>
                  </div>

                  {/* Conteúdo do Post */}
                  <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>

                  {/* Imagem do Post (se houver) */}
                  {post.image && (
                    <img
                      src={post.image}
                      alt="Post"
                      className="w-full rounded-lg mb-4 border-2 border-gray-200"
                    />
                  )}

                  {/* Ações do Post */}
                  <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => handleLikePost(post.id)}
                      className={`flex items-center gap-2 transition-colors ${
                        post.liked 
                          ? 'text-pink-600 font-semibold' 
                          : 'text-gray-600 hover:text-pink-600'
                      }`}
                    >
                      <ThumbsUp className={`w-5 h-5 ${post.liked ? 'fill-current' : ''}`} />
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                      <span>{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors ml-auto">
                      <Share2 className="w-5 h-5" />
                      <span>Compartilhar</span>
                    </button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Carregar Mais */}
            <div className="text-center">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Carregar mais posts
              </Button>
            </div>
          </div>
        )}

        {/* Ações */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Button
            onClick={onBack}
            variant="outline"
            size="lg"
            className="flex-1"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Voltar ao Início
          </Button>
          <Button
            onClick={() => window.print()}
            size="lg"
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <Download className="mr-2 w-5 h-5" />
            Salvar Resultados
          </Button>
        </div>
      </div>

      {/* Modal de Imagem em Tela Cheia */}
      {fullscreenImage && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setFullscreenImage(null)}
        >
          <button
            onClick={() => setFullscreenImage(null)}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={fullscreenImage}
            alt="Imagem em tela cheia"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-4 text-white text-sm">Clique fora da imagem para fechar</p>
        </div>
      )}
    </div>
  )
}
