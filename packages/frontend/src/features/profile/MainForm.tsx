
import React, { useState } from "react"
import Step1 from "./Step1-BasicInfo"
import Step2 from "./Step2-TheValueYouBring"
import Step3 from "./Step3-theconnectionYouAreSeeking"

const MainForm: React.FC = () => {
  const [formData, setFormData] = useState({
    step1: { 
      name: "",
      projectLink: "",
      image: undefined, 
      },
    step2: {
      role_description: "",
      countryRegion: "",
      valueSentence: "",
      keywords: [],
      currentChallenge: "",
    },
    step3: {
  connectionTypes: [],
  engagementTypes:[],
  contactInfo: {
    phone: "",
    linkedInUrl:"",
    websiteUrl:"",
    other:"",
  },
   isVisible: false
    },
  })

  const [currentStep, setCurrentStep] = useState<number>(1)

  const nextStep = () => setCurrentStep((prev) => prev + 1)
  const prevStep = () => setCurrentStep((prev) => prev - 1)

  const handleDataChange = (data: any) => {
    setFormData((prev) => ({
      ...prev,
      [`step${currentStep}`]: data,
    }))
  }

  // אינדיקטור לשלבים העליונים
  const renderStepIndicator = () => {
    const stepLabels = ["Basic Info", "Your Value", "Connection"]

    return (
      <div className="flex items-center justify-center mb-10">
        {stepLabels.map((label, index) => {
          const isActive = currentStep === index + 1
          const isCompleted = currentStep > index + 1

          return (
            <div className="flex items-center" key={index}>
              {/* עיגול עם מספר השלב */}
                        <div
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold 
                ${isActive
                  ? "bg-pink-500 text-white"
                  : isCompleted
                  ? "bg-pink-300 text-white"
                  : "bg-gray-200 text-gray-600"
                }`}
            >
                {index + 1}
              </div>

              {/* קו מחבר בין השלבים */}
              {index < stepLabels.length - 1 && (
                <div className="w-10 h-0.5 bg-gray-300 mx-2"></div>
              )}
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pt-32 pb-10">
      {/* padding-top מוגדל (pt-32) כדי לא להיתקע מתחת ל-Header */}
      <div>
        {renderStepIndicator()}

        {/* שלבים לפי מצב */}
        {(() => {
          switch (currentStep) {
            case 1:
              return (
                <Step1
                  nextStep={nextStep}
                  handleDataChange={handleDataChange}
                  initialData={formData.step1}
                />
              )
            case 2:
              return (
                <Step2
                  nextStep={nextStep}
                  prevStep={prevStep}
                  handleDataChange={handleDataChange}
                  initialData={formData.step2}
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
            default:
              return null
          }
        })()}
      </div>
    </div>
  )
}

export default MainForm
