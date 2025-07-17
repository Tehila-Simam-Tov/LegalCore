
import React, { useEffect, useState } from "react"
import { Input } from "../../components/UI/Input/input"
import { AvatarSelector } from "../../components/Avater/AvaterSekector"
import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { Button } from "../../components/UI/Button/button"

const schema = yup.object({
  name: yup.string().required("Name is required"),
})

type FormValues = {
  name: string
  projectLink?: string
  previewUrl?: string
  image?: File | string
}

type Step1Props = {
  nextStep: () => void
  handleDataChange: (data: FormValues) => void
  initialData: FormValues
  editingFromReview?: number | null
  setStep?: (step: number) => void
  setEditingFromReview?: (val: number | null) => void
}

const Step1_BasicInfo: React.FC<Step1Props> = ({
  nextStep,
  handleDataChange,
  initialData,
  editingFromReview,
  setStep,
  setEditingFromReview,
}) => {
  const [userEmail, setUserEmail] = useState<string>("")
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [image, setImage] = useState<File | string | undefined>(undefined)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: initialData.name || "",
      projectLink: initialData.projectLink || "",
      image: initialData.image || undefined,
      previewUrl: initialData.previewUrl || "",
    },
  })

  // עדכון הטופס כשהנתונים משתנים (למשל אחרי רענון)
  useEffect(() => {
    reset({
      name: initialData.name || "",
      projectLink: initialData.projectLink || "",
      image: initialData.image || undefined,
      previewUrl: initialData.previewUrl || "",
    })
  }, [initialData, reset])

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        setUserEmail(parsed?.email || "")
      } catch (err) {
        console.error("Error decoding user:", err)
      }
    }
  }, [])

  useEffect(() => {
    let objectUrl: string | undefined

    if (initialData.image) {
      setImage(initialData.image)

      if (typeof initialData.image === "string") {
        setPreviewUrl(initialData.image)
      } else {
        objectUrl = URL.createObjectURL(initialData.image)
        setPreviewUrl(objectUrl)
      }
    }

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [initialData.image])

  const handleImageSelected = (file: File) => {
    setImage(file)
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
  }

  const handleAvatarSelected = (url: string) => {
    setImage(url)
    setPreviewUrl(url)
  }

  const onSubmit = (data: FormValues) => {
    handleDataChange({ ...data, image, previewUrl: previewUrl || undefined })

    // אם חזרנו משלב הסקירה, ננקה את המשתנה ונמשיך
    if (editingFromReview && setEditingFromReview) {
      setEditingFromReview(null)
    }

    nextStep()
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="container bg-card text-card-foreground rounded-2xl shadow-xl p-8 space-y-6 animate-fade-in"
      dir="rtl"
    >
      <h2 className="text-3xl font-oswald text-primary text-center font-bold">
        Basic Information
      </h2>

      {/* Avatar Selector */}
      <AvatarSelector
        previewUrl={previewUrl}
        onImageSelected={handleImageSelected}
        onAvatarSelected={handleAvatarSelected}
      />

      {/* Full Name */}
      <div className="flex flex-col space-y-1">
        <label htmlFor="name" className="font-medium text-lg text-foreground">
          Full Name <span className="text-destructive">*</span>
        </label>
        <Input
          type="text"
          id="name"
          {...register("name", {
            onChange: (e) => {
              // שמירה מיידית בכל שינוי
              handleDataChange({
                name: e.target.value,
                projectLink: initialData.projectLink || "",
                image: initialData.image,
                previewUrl: initialData.previewUrl,
              })
            }
          })}
          placeholder="Enter your full name"
          className="bg-input border border-border focus:ring-ring focus:border-primary"
        />
        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div className="flex flex-col space-y-1">
        <label htmlFor="email" className="font-medium text-lg text-foreground">
          Email
        </label>
        <Input
          type="email"
          id="email"
          value={userEmail}
          readOnly
          className="bg-muted border border-border text-muted-foreground"
        />
      </div>

      {/* Project Link */}
      <div className="flex flex-col space-y-1">
        <label htmlFor="projectLink" className="font-medium text-lg text-foreground">
          Project Link
        </label>
        <Input
          type="text"
          id="projectLink"
          {...register("projectLink", {
            onChange: (e) => {
              // שמירה מיידית בכל שינוי
              handleDataChange({
                name: initialData.name || "",
                projectLink: e.target.value,
                image: initialData.image,
                previewUrl: initialData.previewUrl,
              })
            }
          })}
          placeholder="https://yourproject.com"
          className="bg-input border border-border focus:ring-ring focus:border-primary"
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end pt-4">
        <Button
          type="submit"
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6 py-2"
        >
          Next
        </Button>
      </div>
    </form>
  )
}

export default Step1_BasicInfo
