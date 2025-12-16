import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(request: NextRequest) {
  try {
    const { imageData } = await request.json()

    if (!imageData) {
      return NextResponse.json(
        { error: 'Imagem não fornecida' },
        { status: 400 }
      )
    }

    // Validação com GPT-4 Vision - CRITÉRIOS MAIS FLEXÍVEIS
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Você é um sistema de validação de imagens corporais. Analise esta imagem e responda APENAS com um JSON no seguinte formato:

{
  "isHuman": true/false,
  "bodyVisible": true/false,
  "reason": "explicação breve"
}

CRITÉRIOS SIMPLES E FLEXÍVEIS:

✅ ACEITE (isHuman: true, bodyVisible: true) se:
- Houver um corpo humano real visível na imagem
- Pelo menos parte significativa do corpo está visível (tronco, pernas, ou corpo completo)
- É uma pessoa real (não desenho, ilustração ou boneco)
- A foto mostra uma pessoa, mesmo que a qualidade não seja perfeita

❌ REJEITE (isHuman: false) APENAS se for:
- Parede vazia, objeto, móvel
- Animal, pet
- Apenas rosto/cabeça isolado (sem corpo)
- Desenho, ilustração, boneco, manequim
- Ambiente completamente vazio

IMPORTANTE: 
- Seja FLEXÍVEL com qualidade de iluminação (aceite fotos com luz razoável)
- Seja FLEXÍVEL com nitidez (aceite fotos levemente desfocadas)
- Seja FLEXÍVEL com posição (aceite diferentes poses)
- FOQUE APENAS em detectar se há um corpo humano real
- NÃO seja muito rigoroso com detalhes técnicos`
            },
            {
              type: 'image_url',
              image_url: {
                url: imageData,
                detail: 'low'
              }
            }
          ]
        }
      ],
      max_tokens: 200,
      temperature: 0.2
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      return NextResponse.json(
        { 
          isValid: false,
          error: 'Resposta vazia da API de validação',
          message: 'Erro ao validar imagem. Tente novamente.'
        },
        { status: 500 }
      )
    }

    // Parse do JSON retornado
    let validation
    try {
      validation = JSON.parse(content)
    } catch (parseError) {
      console.error('Erro ao fazer parse da resposta:', content)
      return NextResponse.json(
        { 
          isValid: false,
          error: 'Erro ao processar resposta da validação',
          message: 'Erro ao validar imagem. Tente novamente.'
        },
        { status: 500 }
      )
    }

    // Validação SIMPLIFICADA - apenas verifica se há humano
    const isValid = validation.isHuman === true && validation.bodyVisible === true

    return NextResponse.json({
      isValid,
      details: validation,
      message: isValid 
        ? 'Imagem válida para análise' 
        : validation.reason || 'Não foi possível identificar um corpo humano na imagem'
    })

  } catch (error) {
    console.error('Erro na validação:', error)
    
    return NextResponse.json(
      { 
        isValid: false,
        error: 'Erro ao validar imagem',
        details: error instanceof Error ? error.message : 'Erro desconhecido',
        message: 'Erro ao validar imagem. Tente novamente.'
      },
      { status: 500 }
    )
  }
}
