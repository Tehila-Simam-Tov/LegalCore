
// import React, { useEffect, useState } from "react"
// import { Input } from "../../components/UI/Input/input"
// import { AvatarSelector } from "../../components/Avater/AvaterSekector"
// import * as yup from "yup"
// import { useForm } from "react-hook-form"
// import { yupResolver } from "@hookform/resolvers/yup"
// import { Button } from "../../components/UI/Button/button"

// const schema = yup.object({
//   name: yup.string().required("Name is required"),
// })

// type FormValues = {
//   name: string
//   projectLink?: string
//   image?: File | string
// }

// const Step1_BasicInfo: React.FC<{
//   nextStep: () => void
//   handleDataChange: (data: { name?: string; image?: File | string; projectLink?: string }) => void
//   initialData: { name?: string; projectLink?: string }
// }> = ({ nextStep, handleDataChange, initialData }) => {
//   const [userEmail, setUserEmail] = useState<string>("JLI@gmail.com")
//   const [previewUrl, setPreviewUrl] = useState<string | null>(null)
//   const [image, setImage] = useState<File | string | undefined>(undefined)

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<FormValues>({
//     resolver: yupResolver(schema),
//     defaultValues: {
//       name: initialData.name || "",
//       projectLink: initialData.projectLink || "",
//     },
//   })

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user")
//     if (storedUser) {
//       try {
//         const parsed = JSON.parse(storedUser)
//         setUserEmail(parsed?.userEmail)
//       } catch (err) {
//         console.error("Error decoding user:", err)
//       }
//     }
//   }, [])

//   const handleImageSelected = (file: File) => {
//     setImage(file)
//     setPreviewUrl(URL.createObjectURL(file))
//   }

//   const handleAvatarSelected = (url: string) => {
//     setImage(url)
//     setPreviewUrl(url)
//   }

//   const onSubmit = (data: FormValues) => {
//     handleDataChange({ ...data, image })
//     nextStep()
//   }

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="max-w-md mx-auto p-8 bg-sky-50 rounded-2xl shadow-lg space-y-8"
//       dir="rtl"
//     >
//       <h2 className="text-3xl font-bold text-sky-700 mb-4 text-center">
//         create profile      </h2>

//       <AvatarSelector
//         previewUrl={previewUrl}
//         onImageSelected={handleImageSelected}
//         onAvatarSelected={handleAvatarSelected}
//       />

//       <div className="flex flex-col">
//         <label htmlFor="name" className="mb-2 text-sky-800 font-semibold text-lg">
//           full name <span className="text-red-600">*</span>
//         </label>
//         <Input
//           type="text"
//           id="name"
//           {...register("name")}
//           placeholder="enter your full name"
//           className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
//         />
//         {errors.name && (
//           <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
//         )}
//       </div>

//       <div className="flex flex-col">
//         <label htmlFor="email" className="mb-2 text-sky-800 font-semibold text-lg">
//           email
//         </label>
//         <Input
//           type="email"
//           id="email"
//           value={userEmail}
//           readOnly
//           className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
//         />
//       </div>

//       <div className="flex flex-col">
//         <label htmlFor="projectLink" className="mb-2 text-sky-800 font-semibold text-lg">
//           project link
//         </label>
//         <Input
//           type="text"
//           id="projectLink"
//           {...register("projectLink")}
//           placeholder="https://yourproject.com"
//           className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
//         />
//       </div>

//       <div className="flex flex-row-reverse justify-between pt-4">
//         <Button
//         type="submit"
//           variant="default"
//           size="lg"
//           className="px-6 py-2 rounded-xl"
//         >
//           Next
//         </Button>
//       </div>
//     </form>
//   )
// }

// export default Step1_BasicInfo
import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Input } from "../../components/UI/Input/input"
import { AvatarSelector } from "../../components/Avater/AvaterSekector"
import { Button } from "../../components/UI/Button/button"

//
// 1) מגדירים טיפוס חדש שכולל את בחירת התמונה
//
type FormValues = {
  name: string
  projectLink?: string
  image?: File | string
}

//
// 2) אם תרצי ולידציה על פרויקט לינק (URL) או תמונה – אפשר להרחיב כאן
//
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
})

const Step1_BasicInfo: React.FC<{
  nextStep: () => void
  handleDataChange: (data: FormValues) => void
  initialData: Partial<FormValues>
}> = ({ nextStep, handleDataChange, initialData }) => {
  const [userEmail, setUserEmail] = useState<string>("")
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    typeof initialData.image === "string" ? initialData.image : null
  )

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: initialData.name || "",
      projectLink: initialData.projectLink || "",
      image: initialData.image,
    },
  })
useEffect(() => {
  const email = localStorage.getItem("userEmail") || ""
  setUserEmail(email)
}, [])

  const handleImageSelected = (file: File) => {
    // יצירת URL לתצוגה מקומית
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    setValue("image", file, { shouldValidate: true })
  }

  const handleAvatarSelected = (url: string) => {
    setPreviewUrl(url)
    setValue("image", url, { shouldValidate: true })
  }

  const onSubmit = (data: FormValues) => {
    handleDataChange(data)
    nextStep()
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto p-8 bg-sky-50 rounded-2xl shadow-lg space-y-8"
      dir="rtl"
    >
      <h2 className="text-3xl font-bold text-sky-700 mb-4 text-center">
        Create Profile
      </h2>

      <AvatarSelector
        previewUrl={previewUrl}
        onImageSelected={handleImageSelected}
        onAvatarSelected={handleAvatarSelected}
      />
      {/* עוזר ל-React Hook Form “לשמוע” על השדה */}
      <input type="hidden" {...register("image")} />

      <div className="flex flex-col">
        <label htmlFor="name" className="mb-2 text-sky-800 font-semibold text-lg">
          Full Name <span className="text-red-600">*</span>
        </label>
        <Input
          type="text"
          id="name"
          {...register("name")}
          placeholder="Enter your full name"
          className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div className="flex flex-col">
        <label htmlFor="email" className="mb-2 text-sky-800 font-semibold text-lg">
          Email
        </label>
        <Input
          type="email"
          id="email"
          value={userEmail}
          readOnly
          className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="projectLink" className="mb-2 text-sky-800 font-semibold text-lg">
          Project Link
        </label>
        <Input
          type="text"
          id="projectLink"
          {...register("projectLink")}
          placeholder="https://yourproject.com"
          className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
        />
        {errors.projectLink && (
          <p className="text-red-500 text-sm mt-1">
            {errors.projectLink.message}
          </p>
        )}
      </div>

      <div className="flex flex-row-reverse justify-between pt-4">
          <Button
            type="button"
            variant="default"
            size="lg"
            className="px-6 py-2 rounded-xl"
            onClick={handleSubmit(onSubmit)}
          >
            Next
          </Button>
      </div>
    </form>
  )
}

export default Step1_BasicInfo
