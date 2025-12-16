'use client'

import { useState, useEffect } from 'react'
import { Toaster } from 'sonner'
import Dashboard from './components/Dashboard'
import Login from './components/Login'
import SocialLogin from './components/SocialLogin'
import FunnelStep1 from './components/FunnelStep1'
import FunnelStep2 from './components/FunnelStep2'
import FunnelStep3 from './components/FunnelStep3'
import FunnelStep4 from './components/FunnelStep4'
import FunnelStep5 from './components/FunnelStep5'
import FunnelStep6 from './components/FunnelStep6'
import FunnelStep7 from './components/FunnelStep7'
import FunnelStep8 from './components/FunnelStep8'
import PhotoCapture from './components/PhotoCapture'
import Processing from './components/Processing'
import Paywall from './components/Paywall'
import Results from './components/Results'
import ConnectionScreen from './components/ConnectionScreen'
import ConnectionScreen5to8 from './components/ConnectionScreen5to8'

export type UserData = {
  // Etapa 1 - Emocional
  bodyFeeling?: string
  effortReflection?: string
  mainConcern?: string
  mainConcernOther?: string
  
  // Etapa 2 - Atividade Física
  practicesActivity?: boolean
  activityType?: string
  weeklyFrequency?: string
  intensity?: string
  dailyMovement?: string
  activityLevel?: string
  
  // Etapa 3 - Dados Corporais
  height?: number
  weight?: number
  biologicalSex?: string
  
  // Etapa 4 - Complementares
  age?: number
  goal?: string
  dailyRoutine?: string
  
  // Etapa 5 - Caneta
  pen?: string
  otherPen?: string
  
  // Etapa 6 - Dose
  dose?: string
  otherDose?: string
  
  // Etapa 7 - Tempo de Uso
  usageTime?: string
  
  // Etapa 8 - Última Aplicação
  lastApplication?: string
  customApplicationDate?: string
  
  // Etapa 9 - Foto
  frontPhoto?: string
  sidePhoto?: string
  backPhoto?: string
  
  // Resultados
  bodyFatPercentage?: number
  fatMass?: number
  leanMass?: number
  bmr?: number
  tdee?: number
  analysis?: string
  recommendations?: string[]
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState<string>('dashboard')
  const [userData, setUserData] = useState<UserData>({})
  const [hasPaid, setHasPaid] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Verificar se usuário já está logado ao carregar a página
  useEffect(() => {
    const user = localStorage.getItem('user')
    if (user) {
      const parsedUser = JSON.parse(user)
      if (parsedUser.loggedIn) {
        setIsLoggedIn(true)
      }
    }
  }, [])

  const updateUserData = (data: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...data }))
  }

  const handleLoginSuccess = () => {
    setIsLoggedIn(true)
    setCurrentStep('step1')
  }

  const handleSocialLoginSuccess = () => {
    setIsLoggedIn(true)
    setCurrentStep('paywall')
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    setIsLoggedIn(false)
    setCurrentStep('dashboard')
    setUserData({})
    setHasPaid(false)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 'dashboard':
        return (
          <Dashboard
            onStartAnalysis={() => setCurrentStep('step1')}
            onViewResults={() => setCurrentStep('results')}
            isLoggedIn={isLoggedIn}
            onLogout={handleLogout}
          />
        )
      
      case 'login':
        return (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onBack={() => setCurrentStep('dashboard')}
          />
        )
      
      case 'step1':
        return (
          <FunnelStep1
            userData={userData}
            onNext={(data) => {
              updateUserData(data)
              setCurrentStep('connection1')
            }}
            onBack={() => setCurrentStep('dashboard')}
          />
        )
      
      case 'connection1':
        return (
          <ConnectionScreen
            userData={userData}
            stepNumber={1}
            onContinue={() => setCurrentStep('step2')}
          />
        )
      
      case 'step2':
        return (
          <FunnelStep2
            userData={userData}
            onNext={(data) => {
              updateUserData(data)
              setCurrentStep('connection2')
            }}
            onBack={() => setCurrentStep('step1')}
          />
        )
      
      case 'connection2':
        return (
          <ConnectionScreen
            userData={userData}
            stepNumber={2}
            onContinue={() => setCurrentStep('step3')}
          />
        )
      
      case 'step3':
        return (
          <FunnelStep3
            userData={userData}
            onNext={(data) => {
              updateUserData(data)
              setCurrentStep('connection3')
            }}
            onBack={() => setCurrentStep('step2')}
          />
        )
      
      case 'connection3':
        return (
          <ConnectionScreen
            userData={userData}
            stepNumber={3}
            onContinue={() => setCurrentStep('step4')}
          />
        )
      
      case 'step4':
        return (
          <FunnelStep4
            userData={userData}
            onNext={(data) => {
              updateUserData(data)
              setCurrentStep('connection4')
            }}
            onBack={() => setCurrentStep('step3')}
          />
        )
      
      case 'connection4':
        return (
          <ConnectionScreen
            userData={userData}
            stepNumber={4}
            onContinue={() => setCurrentStep('step5')}
          />
        )
      
      case 'step5':
        return (
          <FunnelStep5
            userData={userData}
            onNext={(data) => {
              updateUserData(data)
              setCurrentStep('step6')
            }}
            onBack={() => setCurrentStep('step4')}
          />
        )
      
      case 'step6':
        return (
          <FunnelStep6
            userData={userData}
            onNext={(data) => {
              updateUserData(data)
              setCurrentStep('step7')
            }}
            onBack={() => setCurrentStep('step5')}
          />
        )
      
      case 'step7':
        return (
          <FunnelStep7
            userData={userData}
            onNext={(data) => {
              updateUserData(data)
              setCurrentStep('step8')
            }}
            onBack={() => setCurrentStep('step6')}
          />
        )
      
      case 'step8':
        return (
          <FunnelStep8
            userData={userData}
            onNext={(data) => {
              updateUserData(data)
              setCurrentStep('connection5to8')
            }}
            onBack={() => setCurrentStep('step7')}
          />
        )
      
      case 'connection5to8':
        return (
          <ConnectionScreen5to8
            userData={userData}
            onContinue={() => setCurrentStep('socialLogin')}
          />
        )
      
      case 'socialLogin':
        return (
          <SocialLogin
            onLoginSuccess={() => {
              setIsLoggedIn(true)
              setCurrentStep('photo')
            }}
          />
        )
      
      case 'photo':
        return (
          <PhotoCapture
            onNext={(photos) => {
              updateUserData(photos)
              setCurrentStep('processing')
            }}
            onBack={() => setCurrentStep('socialLogin')}
          />
        )
      
      case 'processing':
        return (
          <Processing
            userData={userData}
            onComplete={(results) => {
              updateUserData(results)
              setCurrentStep('paywall')
            }}
            onBack={() => setCurrentStep('photo')}
          />
        )
      
      case 'paywall':
        return (
          <Paywall
            onPaymentComplete={() => {
              setHasPaid(true)
              setCurrentStep('results')
            }}
          />
        )
      
      case 'results':
        return (
          <Results
            userData={userData}
            onBack={() => setCurrentStep('dashboard')}
          />
        )
      
      default:
        return (
          <Dashboard
            onStartAnalysis={() => setCurrentStep('step1')}
            onViewResults={() => setCurrentStep('results')}
            isLoggedIn={isLoggedIn}
            onLogout={handleLogout}
          />
        )
    }
  }

  return (
    <>
      <Toaster 
        position="top-center" 
        richColors 
        expand={false}
        duration={3000}
        closeButton
      />
      <div className="min-h-screen bg-[#0D0D0D]">
        {renderStep()}
      </div>
    </>
  )
}
