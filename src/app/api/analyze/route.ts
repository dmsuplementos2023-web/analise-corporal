import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

export async function POST(request: NextRequest) {
  try {
    const { frontPhoto, sidePhoto, userData } = await request.json()

    if (!frontPhoto || !sidePhoto) {
      return NextResponse.json(
        { message: 'Fotos não fornecidas' },
        { status: 400 }
      )
    }

    // Verifica se a API Key está configurada
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { 
          message: 'Configure sua chave da API OpenAI nas configurações do projeto.',
          needsConfig: true
        },
        { status: 200 }
      )
    }

    // Cria instância do OpenAI apenas no servidor
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    })

    // ========================================
    // ETAPA 1: VALIDAÇÃO DE IMAGEM (OBRIGATÓRIA)
    // ========================================
    console.log('🔍 Iniciando validação de imagem...')

    const validationPrompt = `Você é um sistema de validação de imagens para análise corporal.

Analise as imagens fornecidas e responda APENAS com um JSON válido (sem markdown, sem \`\`\`json):

{
  "isValid": true/false,
  "hasHuman": true/false,
  "hasTorsoAndLegs": true/false,
  "hasGoodLighting": true/false,
  "isNotBlurry": true/false,
  "reason": "explicação curta do motivo se inválida"
}

CRITÉRIOS DE VALIDAÇÃO:

✅ IMAGEM VÁLIDA se:
- Existe um corpo humano claramente visível
- Tronco E pernas estão visíveis (ou corpo inteiro)
- Iluminação adequada (não muito escura)
- Foto não está borrada/desfocada
- É uma foto de pessoa real (não desenho, não objeto)

❌ IMAGEM INVÁLIDA se for:
- Parede, objeto, animal, ambiente vazio
- Apenas rosto ou parte muito pequena do corpo
- Muito escura ou muito borrada
- Desenho, ilustração, imagem genérica
- Não é possível identificar um corpo humano

Seja RIGOROSO: se não houver um corpo humano CLARAMENTE visível com tronco e pernas, marque como inválida.`

    const validationResponse = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: validationPrompt
            },
            {
              type: 'image_url',
              image_url: {
                url: frontPhoto,
                detail: 'low' // Usa 'low' para validação rápida
              }
            },
            {
              type: 'image_url',
              image_url: {
                url: sidePhoto,
                detail: 'low'
              }
            }
          ]
        }
      ],
      max_tokens: 300,
      temperature: 0.1
    })

    const validationContent = validationResponse.choices[0]?.message?.content

    if (!validationContent) {
      throw new Error('Erro na validação da imagem')
    }

    // Remove possíveis markdown wrappers
    const cleanValidationContent = validationContent
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim()

    const validation = JSON.parse(cleanValidationContent)

    console.log('📋 Resultado da validação:', validation)

    // Se a imagem NÃO for válida, retorna erro específico
    if (!validation.isValid || !validation.hasHuman) {
      console.log('❌ Imagem inválida detectada')
      return NextResponse.json(
        { 
          message: 'Não foi possível identificar um corpo humano na imagem. Tire uma foto do seu corpo conforme as instruções para continuar.',
          invalidImage: true,
          validationDetails: validation
        },
        { status: 400 }
      )
    }

    console.log('✅ Imagem validada com sucesso! Prosseguindo com análise corporal...')

    // ========================================
    // ETAPA 2: ANÁLISE CORPORAL (só executa se imagem válida)
    // ========================================

    // Prompt ULTRA otimizado para análise PRECISA baseada em definição visual
    const prompt = `Você é um especialista ELITE em avaliação de composição corporal com 20 anos de experiência. Analise as fotos fornecidas (frontal e lateral) com MÁXIMA PRECISÃO e ATENÇÃO aos detalhes visuais.

DADOS DO PACIENTE:
- Peso: ${userData.weight}kg
- Altura: ${userData.height}cm
- Idade: ${userData.age} anos
- Sexo biológico: ${userData.biologicalSex}
- Pratica atividade física: ${userData.practicesActivity ? 'Sim' : 'Não'}
${userData.practicesActivity ? `- Tipo: ${userData.activityType}, Frequência: ${userData.weeklyFrequency}, Intensidade: ${userData.intensity}` : ''}

🎯 METODOLOGIA DE ANÁLISE VISUAL PRECISA:

**PASSO 1 - AVALIAÇÃO DETALHADA DA DEFINIÇÃO MUSCULAR:**

Examine CUIDADOSAMENTE cada região e atribua pontos:

📍 **ABDÔMEN** (peso 40% na análise):
- Abdômen completamente liso/sem definição = +8 pontos BF
- Leve linha central visível = +5 pontos
- Linhas do "six pack" começando a aparecer = +2 pontos
- Definição clara de 4-6 "gomos" = -2 pontos
- Definição extrema com oblíquos marcados = -5 pontos

📍 **VASCULARIZAÇÃO** (peso 25%):
- Sem veias visíveis = +5 pontos
- Veias leves nos braços = +2 pontos
- Veias moderadas em braços/antebraços = -2 pontos
- Veias proeminentes (braços, ombros, pernas) = -5 pontos
- Vascularização extrema = -8 pontos

📍 **SEPARAÇÃO MUSCULAR** (peso 20%):
- Músculos sem separação visível = +5 pontos
- Leve separação em deltoide/bíceps = +2 pontos
- Separação clara em músculos principais = -2 pontos
- Separação detalhada (deltoide 3 cabeças, quadríceps 4 cabeças) = -5 pontos

📍 **DEFINIÇÃO FACIAL E MANDÍBULA** (peso 10%):
- Rosto arredondado, mandíbula não definida = +3 pontos
- Mandíbula levemente definida = +1 ponto
- Mandíbula bem definida, rosto angular = -2 pontos
- Definição extrema (maçãs do rosto, mandíbula cortante) = -4 pontos

📍 **CINTURA E FLANCOS** (peso 5%):
- Acúmulo visível nos flancos = +3 pontos
- Cintura reta sem acúmulo = 0 pontos
- Cintura fina e definida = -2 pontos

**PASSO 2 - CÁLCULO DO BF BASEADO EM PONTOS:**

Some todos os pontos e aplique à base:
- Base Homem: 15%
- Base Mulher: 22%

BF Final = Base + Pontos

**PASSO 3 - VALIDAÇÃO COM FAIXAS REALISTAS:**

🔴 **HOMENS:**
- 5-8%: Vascularização extrema, estrias, definição absurda (fisiculturistas em competição)
- 8-12%: Abdômen 6-8 gomos, veias proeminentes, separação muscular clara
- 12-15%: Abdômen 4-6 gomos visível, veias nos braços, boa definição
- 15-18%: Leve definição abdominal, alguma vascularização
- 18-22%: Pouca definição, corpo "normal/saudável"
- 22-25%: Sem definição, leve acúmulo
- 25%+: Acúmulo visível de gordura

🔵 **MULHERES:**
- 10-14%: Definição extrema, vascularização, abdômen marcado (atletas elite)
- 14-18%: Abdômen definido, boa separação muscular, veias leves
- 18-22%: Leve definição, corpo atlético/fitness
- 22-25%: Corpo tonificado sem definição extrema
- 25-28%: Corpo saudável, sem definição
- 28-32%: Leve acúmulo
- 32%+: Acúmulo visível de gordura

**PASSO 4 - CORREÇÕES IMPORTANTES:**

⚠️ **NUNCA superestime o BF se houver:**
- Qualquer veia visível = máximo 18% (homem) ou 24% (mulher)
- Abdômen com linhas = máximo 15% (homem) ou 22% (mulher)
- Separação muscular clara = máximo 12% (homem) ou 20% (mulher)

⚠️ **Pessoas ativas com massa muscular:**
- Peso "alto" + definição visível = BF BAIXO (músculo pesa mais que gordura)
- Priorize SEMPRE o que você VÊ sobre fórmulas matemáticas

**PASSO 5 - CÁLCULOS DERIVADOS:**

Após determinar o BF com precisão:
1. Massa Gorda = (Peso × BF) / 100
2. Massa Magra = Peso - Massa Gorda
3. TMB (Mifflin-St Jeor):
   - Homem: (10 × peso) + (6.25 × altura) - (5 × idade) + 5
   - Mulher: (10 × peso) + (6.25 × altura) - (5 × idade) - 161
4. TDEE = TMB × fator atividade:
   - Sedentário: 1.2
   - Leve (1-3x/sem): 1.375
   - Moderado (3-5x/sem): 1.55
   - Intenso (6-7x/sem): 1.725
   - Muito intenso (2x/dia): 1.9

📊 **FORMATO DE RESPOSTA:**

Retorne APENAS um JSON válido (sem markdown, sem \`\`\`json) com esta estrutura:

{
  "bodyFatPercentage": [número com 1 casa decimal, ex: 14.5],
  "fatMass": [massa gorda em kg com 1 casa decimal],
  "leanMass": [massa magra em kg com 1 casa decimal],
  "bmr": [taxa metabólica basal em kcal, número inteiro],
  "tdee": [gasto energético total diário em kcal, número inteiro],
  "analysis": "[análise detalhada em 2-3 frases sobre o que você OBSERVOU VISUALMENTE nas fotos: nível de definição, vascularização, separação muscular, etc.]",
  "recommendations": ["recomendação específica 1", "recomendação específica 2", "recomendação específica 3", "recomendação específica 4", "recomendação específica 5"]
}

🎯 **LEMBRE-SE:** Seja PRECISO e REALISTA. Se você VÊ definição muscular, veias, separação - o BF é BAIXO. Não deixe que o peso te engane. Músculo é denso e pesa mais que gordura.`

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: prompt
            },
            {
              type: 'image_url',
              image_url: {
                url: frontPhoto,
                detail: 'high'
              }
            },
            {
              type: 'image_url',
              image_url: {
                url: sidePhoto,
                detail: 'high'
              }
            }
          ]
        }
      ],
      max_tokens: 1500,
      temperature: 0.2 // Temperatura muito baixa para máxima consistência e precisão
    })

    const content = response.choices[0]?.message?.content

    if (!content) {
      throw new Error('Resposta vazia da OpenAI')
    }

    // Remove possíveis markdown wrappers
    const cleanContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim()

    const results = JSON.parse(cleanContent)

    // Validação e garantia de que os valores existem
    const validatedResults = {
      bodyFatPercentage: Number(results.bodyFatPercentage) || 0,
      fatMass: Number(results.fatMass) || 0,
      leanMass: Number(results.leanMass) || 0,
      bmr: Number(results.bmr) || 0,
      tdee: Number(results.tdee) || 0,
      analysis: results.analysis || 'Análise concluída com sucesso.',
      recommendations: Array.isArray(results.recommendations) ? results.recommendations : []
    }

    // Validação dos resultados
    if (
      validatedResults.bodyFatPercentage === 0 ||
      validatedResults.fatMass === 0 ||
      validatedResults.leanMass === 0 ||
      validatedResults.bmr === 0 ||
      validatedResults.tdee === 0
    ) {
      throw new Error('Valores inválidos retornados pela análise')
    }

    console.log('✅ Análise concluída:', validatedResults)

    return NextResponse.json(validatedResults)
  } catch (error) {
    console.error('❌ Erro na análise:', error)
    
    // Tratamento específico para erro 429 (quota excedida)
    if (error instanceof Error && error.message.includes('429')) {
      return NextResponse.json(
        { 
          message: 'Limite de uso da API OpenAI excedido. Verifique seu plano e créditos em https://platform.openai.com/account/billing',
          quotaExceeded: true
        },
        { status: 200 }
      )
    }
    
    // Para outros erros, retorna status 200 para ativar fallback
    return NextResponse.json(
      { 
        message: error instanceof Error ? error.message : 'Erro ao processar análise',
        error: true
      },
      { status: 200 }
    )
  }
}
