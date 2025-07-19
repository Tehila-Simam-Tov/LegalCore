// שרהלה
import React, { useState } from "react"
import Step1 from "./Step1-BasicInfo"
import Step2 from "./Step2-TheValueYouBring"
import Step3 from "./Step3-theconnectionYouAreSeeking"
import ReviewAndSubmitStep from "./step4-ReviewAndSubmitStep"
import { useAutoSave } from "../../hooks/useAutoSave"
import { useNavigate } from "react-router-dom"


type FormData = {
  step1: {
    name: string
    projectLink: string
    image?: File | string
    previewUrl?: string
  }
  step2: {
    role_description: string
    countryRegion: string
    valueSentence: string
    keywords: string[]
    currentChallenge: string
  }
  step3: {
    connectionTypes: string[]
    engagementTypes: string[]
    contactInfo: {
      phone: string
      linkedInUrl: string
      websiteUrl: string
      other: string
    }
    isVisible: boolean
  }
}

// נתונים ראשוניים לטופס
const initialFormData: FormData = {
  step1: { name: "", projectLink: "", image: undefined },
  step2: {
    role_description: "",
    countryRegion: "",
    valueSentence: "",
    keywords: [],
    currentChallenge: "",
  },
  step3: {
    connectionTypes: [],
    engagementTypes: [],
    contactInfo: {
      phone: "",
      linkedInUrl: "",
      websiteUrl: "",
      other: "",
    },
    isVisible: false,
  },
}

const MainFormCeateProfile: React.FC = () => {
  // שימוש ב-hook לשמירה אוטומטית 5 שניות אחרי הקלדה
  const { data: formData, setData: setFormData } = useAutoSave(initialFormData, {
    key: "profile_form_draft",
    interval: 0, // ללא שמירה תקופתית
    debounceMs: 5000, // 5 שניות
  })

  const [currentStep, setCurrentStep] = useState<number>(1)
  const [editingFromReview, setEditingFromReview] = useState<null | number>(null)

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4))
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1))
  const goToStep = (step: number) => setCurrentStep(step)

  const navigate = useNavigate()


  const handleSkip = () => {
    navigate("/")  // או כל כתובת אחרת שתרצי שיקח את המשתמש אליה
  }


  // פונקציה לעדכון נתונים של שלב ספציפי
  const handleDataChange = (data: any) => {
    setFormData((prev) => ({
      ...prev,
      [`step${currentStep}`]: data,
    }))
  }

  const stepLabels = ["Basic Info", "Your Value", "Connection", "Review"]

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-10">
      {stepLabels.map((label, index) => {
        const step = index + 1
        const isActive = currentStep === step
        const isCompleted = currentStep > step

        return (
          <div className="flex items-center" key={step}>
            <div
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                ${isActive
                  ? "bg-pink-500 text-white"
                  : isCompleted
                    ? "bg-pink-300 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
            >
              {step}
            </div>
            {index < stepLabels.length - 1 && (
              <div className="w-10 h-0.5 bg-gray-300 mx-2" />
            )}
          </div>
        )
      })}
    </div>
  )

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1
            nextStep={nextStep}
            handleDataChange={handleDataChange}
            initialData={formData.step1}
            editingFromReview={editingFromReview}
            setStep={setCurrentStep}
            setEditingFromReview={setEditingFromReview}
          />
        )
      case 2:
        return (
          <Step2
            nextStep={nextStep}
            prevStep={prevStep}
            handleDataChange={handleDataChange}
            initialData={formData.step2}
            editingFromReview={editingFromReview}
            setStep={setCurrentStep}
            setEditingFromReview={setEditingFromReview}
          />
        )
      case 3:
        return (
          <Step3
            nextStep={nextStep}
            prevStep={prevStep}
            handleDataChange={handleDataChange}
            initialData={formData.step3}
          />
        )
      case 4:
        return (
          <ReviewAndSubmitStep
            formData={formData}
            prevStep={prevStep}
            setStep={(step: number) => {
              setEditingFromReview(4)
              goToStep(step)
            }}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pt-32 pb-10">
      {/* הודעה על שמירה אוטומטית */}
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700">
        💾 הנתונים נשמרים אוטומטית 5 שניות אחרי הקלדה. תוכל/י לרענן את הדף בכל עת והנתונים יישמרו.
      </div>

      {renderStepIndicator()}
      {renderCurrentStep()}

      <button
        onClick={handleSkip}
        className="mt-8 px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-semibold rounded-md transition-colors duration-200"
      >
        Skip and Complete Later
      </button>

    </div>
  )
}

export default MainFormCeateProfile
