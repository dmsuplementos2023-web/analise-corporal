'use client'

import { useState, useEffect } from 'react'
import { ArrowRight, Heart, Brain, Sparkles, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { UserData } from '../page'

interface ConnectionScreen5to8Props {
  userData: UserData
  onContinue: () => void
}

export default function ConnectionScreen5to8({ userData, onContinue }: ConnectionScreen5to8Props) {
  const [progress, setProgress] = useState(0)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Animação de entrada
    setTimeout(() => setShowContent(true), 300)

    // Animação de progresso
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 30)

    return () => clearInterval(interval)
  }, [])

  // Gera resumo emocional baseado nas respostas das etapas 5-8
  const getEmotionalSummary = () => {
    const summaries = []

    // Etapa 5 - Caneta
    if (userData.pen) {
      if (userData.pen === 'Ozempic') {
        summaries.push('Você está usando Ozempic, uma escolha popular para controle de peso e saúde metabólica.')
      } else if (userData.pen === 'Saxenda') {
        summaries.push('Você optou por Saxenda, demonstrando comprometimento com sua jornada de emagrecimento.')
      } else if (userData.pen === 'Wegovy') {
        summaries.push('Wegovy é sua escolha, uma medicação moderna e eficaz para perda de peso.')
      } else if (userData.pen === 'Mounjaro') {
        summaries.push('Mounjaro representa sua escolha inovadora para transformação corporal.')
      } else if (userData.pen === 'Victoza') {
        summaries.push('Com Victoza, você está cuidando tanto do peso quanto da saúde metabólica.')
      } else if (userData.pen === 'outro') {
        summaries.push(`Você está usando ${userData.otherPen || 'uma medicação específica'} para sua jornada.`)
      }
    }

    // Etapa 6 - Dose
    if (userData.dose) {
      if (userData.dose === '0.25mg') {
        summaries.push('Começando com uma dose inicial conservadora, priorizando adaptação gradual.')
      } else if (userData.dose === '0.5mg') {
        summaries.push('Sua dose atual mostra progressão cuidadosa no tratamento.')
      } else if (userData.dose === '1.0mg') {
        summaries.push('Com dose terapêutica estabelecida, você está em fase de otimização.')
      } else if (userData.dose === '1.7mg' || userData.dose === '2.4mg') {
        summaries.push('Dose avançada indica comprometimento sério com resultados máximos.')
      }
    }

    // Etapa 7 - Tempo de Uso
    if (userData.usageTime) {
      if (userData.usageTime === 'menos-1-mes') {
        summaries.push('Você está no início da jornada, fase crucial de adaptação e primeiros resultados.')
      } else if (userData.usageTime === '1-3-meses') {
        summaries.push('Com alguns meses de uso, você já está vendo transformações significativas.')
      } else if (userData.usageTime === '3-6-meses') {
        summaries.push('Meio ano de dedicação mostra sua persistência e resultados consolidados.')
      } else if (userData.usageTime === 'mais-6-meses') {
        summaries.push('Mais de 6 meses demonstram comprometimento excepcional com sua saúde.')
      }
    }

    // Etapa 8 - Última Aplicação
    if (userData.lastApplication) {
      if (userData.lastApplication === 'hoje') {
        summaries.push('Aplicação recente mantém você no ritmo ideal do tratamento.')
      } else if (userData.lastApplication === 'ontem' || userData.lastApplication === '2-3-dias') {
        summaries.push('Você está mantendo consistência exemplar nas aplicações.')
      } else if (userData.lastApplication === '4-7-dias') {
        summaries.push('Dentro da janela terapêutica, mantendo o protocolo adequado.')
      } else if (userData.lastApplication === 'mais-7-dias') {
        summaries.push('Há um intervalo maior desde a última aplicação - vamos otimizar isso.')
      }
    }

    return summaries.length > 0 
      ? summaries.join(' ')
      : 'Suas escolhas de tratamento mostram comprometimento com sua transformação corporal.'
  }

  // Formata o nome da medicação para exibição
  const getMedicationDisplay = () => {
    if (!userData.pen) return 'Não informado'
    if (userData.pen === 'outro' && userData.otherPen) {
      return userData.otherPen
    }
    return userData.pen
  }

  // Formata a dosagem para exibição
  const getDoseDisplay = () => {
    if (!userData.dose) return 'Não informado'
    return userData.dose
  }

  // Formata o tempo de tratamento para exibição
  const getUsageTimeDisplay = () => {
    if (!userData.usageTime) return 'Não informado'
    
    const timeMap: { [key: string]: string } = {
      'menos-1-mes': 'Menos de 1 mês',
      '1-3-meses': '1 a 3 meses',
      '3-6-meses': '3 a 6 meses',
      'mais-6-meses': 'Mais de 6 meses'
    }
    
    return timeMap[userData.usageTime] || userData.usageTime
  }

  // Formata a aderência (última aplicação) para exibição
  const getAdherenceDisplay = () => {
    if (!userData.lastApplication) return 'Não informado'
    
    const adherenceMap: { [key: string]: string } = {
      'hoje': 'Hoje',
      'ontem': 'Ontem',
      '2-3-dias': '2 a 3 dias atrás',
      '4-7-dias': '4 a 7 dias atrás',
      'mais-7-dias': 'Mais de 7 dias atrás'
    }
    
    return adherenceMap[userData.lastApplication] || userData.lastApplication
  }

  // Gera explicação detalhada da medicação
  const getMedicationExplanation = () => {
    const medication = userData.pen
    
    if (!medication || medication === 'outro') {
      return 'Medicação personalizada para seu tratamento específico.'
    }

    const explanations: { [key: string]: string } = {
      'Ozempic': 'O Ozempic (semaglutida) é um agonista do receptor GLP-1 que ajuda a controlar os níveis de açúcar no sangue e promove perda de peso. Ele funciona aumentando a produção de insulina quando necessário, reduzindo o apetite e retardando o esvaziamento gástrico. Isso significa que você se sentirá mais saciado por mais tempo, facilitando o controle da alimentação e a perda de peso sustentável.',
      
      'Saxenda': 'O Saxenda (liraglutida) é um medicamento aprovado especificamente para controle de peso. Ele atua nos centros de saciedade do cérebro, reduzindo significativamente o apetite e ajudando você a consumir menos calorias naturalmente. Além disso, melhora o controle glicêmico e pode reduzir riscos cardiovasculares, oferecendo benefícios além da perda de peso.',
      
      'Wegovy': 'O Wegovy (semaglutida em dose mais alta) é uma das medicações mais modernas e eficazes para perda de peso. Estudos mostram que pode ajudar a perder até 15-20% do peso corporal quando combinado com dieta e exercícios. Ele regula o apetite, melhora o metabolismo da glicose e proporciona sensação de saciedade prolongada, tornando sua jornada de emagrecimento mais confortável e eficaz.',
      
      'Mounjaro': 'O Mounjaro (tirzepatida) é uma medicação inovadora que atua em dois receptores (GIP e GLP-1), oferecendo resultados ainda mais impressionantes. Ele não apenas controla o açúcar no sangue e reduz o apetite, mas também melhora significativamente a sensibilidade à insulina e o metabolismo de gorduras. Muitos pacientes relatam perda de peso superior a outras medicações, com melhora notável na composição corporal.',
      
      'Victoza': 'O Victoza (liraglutida) é uma medicação versátil que beneficia tanto o controle glicêmico quanto a perda de peso. Ele protege o coração, reduz riscos cardiovasculares e ajuda a controlar o apetite de forma eficaz. É uma excelente escolha para quem busca não apenas emagrecer, mas também melhorar a saúde metabólica de forma abrangente.'
    }

    return explanations[medication] || 'Medicação eficaz para seu tratamento.'
  }

  // Gera análise da dosagem
  const getDosageAnalysis = () => {
    const dose = userData.dose
    const usageTime = userData.usageTime
    
    if (!dose) return 'Dosagem não informada.'

    let analysis = ''

    // Análise baseada na dose
    if (dose === '0.25mg') {
      analysis = 'Você está em uma dose inicial, o que é perfeito para permitir que seu corpo se adapte gradualmente à medicação. Essa abordagem conservadora minimiza efeitos colaterais e prepara você para doses maiores conforme necessário. '
    } else if (dose === '0.5mg') {
      analysis = 'Sua dose atual representa um equilíbrio entre eficácia e tolerabilidade. Muitos pacientes começam a ver resultados significativos nesta dosagem. '
    } else if (dose === '1.0mg') {
      analysis = 'Esta é uma dose terapêutica robusta que geralmente proporciona excelentes resultados de perda de peso e controle metabólico. '
    } else if (dose === '1.7mg' || dose === '2.4mg') {
      analysis = 'Você está em uma dose avançada, o que indica que seu tratamento está otimizado para resultados máximos. Esta dosagem costuma proporcionar os melhores resultados em termos de perda de peso e controle glicêmico. '
    }

    // Análise baseada no tempo de uso
    if (usageTime === 'menos-1-mes') {
      analysis += 'Como você está no primeiro mês, é normal ainda estar se adaptando. Os resultados mais expressivos geralmente aparecem após 8-12 semanas de uso consistente.'
    } else if (usageTime === '1-3-meses') {
      analysis += 'Com alguns meses de uso, sua dose atual está adequada e você provavelmente já está vendo bons resultados. Continue assim!'
    } else if (usageTime === '3-6-meses') {
      analysis += 'Após vários meses, sua dose está bem estabelecida e você deve estar experimentando os benefícios completos da medicação.'
    } else if (usageTime === 'mais-6-meses') {
      analysis += 'Com mais de 6 meses de tratamento, sua dose está perfeitamente ajustada para manutenção a longo prazo dos resultados alcançados.'
    }

    return analysis
  }

  // Gera mensagem motivacional sobre tempo de tratamento
  const getTimeMotivation = () => {
    const usageTime = userData.usageTime
    
    if (!usageTime) return 'Continue firme em sua jornada!'

    const motivations: { [key: string]: string } = {
      'menos-1-mes': '🌱 Você está plantando as sementes da transformação! O primeiro mês é o mais desafiador, mas também o mais importante. Cada dia que passa, seu corpo se adapta melhor e os resultados começam a aparecer. Mantenha a consistência - grandes mudanças estão a caminho!',
      
      '1-3-meses': '🚀 Você está na fase de decolagem! Este é o período onde os resultados começam a se tornar visíveis e motivadores. Seu corpo está respondendo ao tratamento e cada semana traz novas conquistas. Continue assim - você está no caminho certo para alcançar seus objetivos!',
      
      '3-6-meses': '💪 Você é um exemplo de persistência! Meio ano de dedicação mostra que você está comprometido com sua saúde a longo prazo. Os resultados que você conquistou até agora são apenas o começo. Continue firme - você está construindo hábitos que durarão para sempre!',
      
      'mais-6-meses': '🏆 Você é uma inspiração! Mais de 6 meses de tratamento demonstram disciplina excepcional e comprometimento verdadeiro com sua transformação. Você não está apenas perdendo peso - está transformando sua vida e sua saúde de forma permanente. Parabéns por cada dia de dedicação!'
    }

    return motivations[usageTime] || 'Continue sua jornada com determinação!'
  }

  // Gera mensagem motivacional sobre aderência
  const getAdherenceMotivation = () => {
    const lastApp = userData.lastApplication
    
    if (!lastApp) return 'Mantenha a regularidade nas aplicações!'

    const motivations: { [key: string]: string } = {
      'hoje': '⭐ Perfeito! Você está mantendo uma aderência exemplar ao tratamento. Aplicações regulares são a chave para resultados consistentes e duradouros. Sua disciplina está pavimentando o caminho para o sucesso - continue assim e os resultados virão naturalmente!',
      
      'ontem': '✨ Excelente consistência! Você está no ritmo ideal do tratamento. Manter essa regularidade é fundamental para maximizar os benefícios da medicação. Seu comprometimento está fazendo toda a diferença - cada aplicação no prazo é um passo mais perto dos seus objetivos!',
      
      '2-3-dias': '👍 Muito bem! Você está dentro da janela terapêutica ideal. Essa regularidade mostra que você está levando seu tratamento a sério. Continue mantendo esse padrão - a consistência é o segredo para transformações duradouras!',
      
      '4-7-dias': '💡 Você está no caminho certo! Manter as aplicações dentro do protocolo é essencial para resultados ótimos. Considere definir lembretes para garantir que você não perca nenhuma dose. Cada aplicação no prazo potencializa seus resultados!',
      
      'mais-7-dias': '🎯 Vamos retomar o ritmo! Sabemos que a vida pode ser corrida, mas manter a regularidade nas aplicações é crucial para o sucesso do tratamento. Que tal definir um dia fixo da semana para suas aplicações? Pequenos ajustes na rotina podem fazer uma grande diferença nos resultados. Você consegue - vamos juntos nessa jornada!'
    }

    return motivations[lastApp] || 'Mantenha o foco e a regularidade!'
  }

  // Gera análise racional baseada nas respostas
  const getRationalAnalysis = () => {
    return (
      <div className="space-y-6">
        <div>
          <h4 className="font-bold text-white text-lg mb-2">💊 Medicação Escolhida: {getMedicationDisplay()}</h4>
          <p className="text-white/90 leading-relaxed">{getMedicationExplanation()}</p>
        </div>

        <div>
          <h4 className="font-bold text-white text-lg mb-2">📊 Dosagem: {getDoseDisplay()}</h4>
          <p className="text-white/90 leading-relaxed">{getDosageAnalysis()}</p>
        </div>

        <div>
          <h4 className="font-bold text-white text-lg mb-2">⏰ Tempo de Tratamento: {getUsageTimeDisplay()}</h4>
          <p className="text-white/90 leading-relaxed">{getTimeMotivation()}</p>
        </div>

        <div>
          <h4 className="font-bold text-white text-lg mb-2">✅ Aderência: {getAdherenceDisplay()}</h4>
          <p className="text-white/90 leading-relaxed">{getAdherenceMotivation()}</p>
        </div>
      </div>
    )
  }

  const emotionalSummary = getEmotionalSummary()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center px-4 py-12">
      <Card className={`max-w-3xl w-full p-8 sm:p-12 shadow-2xl bg-white/10 backdrop-blur-md border-2 border-white/20 transition-all duration-700 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        
        {/* Header com Ícone */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-pink-500 to-purple-500 rounded-full p-6">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Entendendo Seu Tratamento
          </h2>
          <p className="text-white/80 text-lg">
            Vamos analisar sua jornada com medicação
          </p>
        </div>

        {/* Barra de Progresso */}
        <div className="mb-8">
          <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
            <div
              className="h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Resumo Emocional */}
        <div className="mb-8 bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-6 border border-pink-300/30 animate-in slide-in-from-left duration-500">
          <div className="flex items-start gap-4">
            <div className="bg-pink-500 rounded-full p-3 flex-shrink-0">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-3">💖 Conexão Emocional</h3>
              <p className="text-white/90 leading-relaxed">
                {emotionalSummary}
              </p>
            </div>
          </div>
        </div>

        {/* Análise Racional */}
        <div className="mb-8 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-sm rounded-2xl p-6 border border-purple-300/30 animate-in slide-in-from-right duration-500 delay-200">
          <div className="flex items-start gap-4">
            <div className="bg-purple-500 rounded-full p-3 flex-shrink-0">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-4">🧠 Análise Racional</h3>
              {getRationalAnalysis()}
            </div>
          </div>
        </div>

        {/* Insights Adicionais */}
        <div className="mb-8 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 backdrop-blur-sm rounded-2xl p-6 border border-indigo-300/30 animate-in slide-in-from-bottom duration-500 delay-300">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle2 className="w-6 h-6 text-green-400" />
            <h3 className="text-xl font-bold text-white">✨ Próximos Passos</h3>
          </div>
          <ul className="space-y-2 text-white/90">
            <li className="flex items-start gap-2">
              <span className="text-green-400 font-bold">•</span>
              <span>Vamos analisar sua composição corporal atual com fotos</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 font-bold">•</span>
              <span>Identificaremos áreas de progresso e oportunidades</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 font-bold">•</span>
              <span>Criaremos recomendações personalizadas para otimizar resultados</span>
            </li>
          </ul>
        </div>

        {/* Botão de Continuar */}
        <Button
          onClick={onContinue}
          size="lg"
          className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 text-white py-6 rounded-xl font-bold text-lg shadow-2xl hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300"
        >
          Continuar para Fotos
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>

        {/* Indicador de Progresso */}
        <div className="mt-6 text-center">
          <p className="text-white/60 text-sm">
            Etapas 5-8 completas • Próximo: Captura de Fotos
          </p>
        </div>
      </Card>
    </div>
  )
}
