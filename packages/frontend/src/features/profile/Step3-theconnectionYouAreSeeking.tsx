// import React from "react"
// import { useForm } from "react-hook-form"
// import { yupResolver } from "@hookform/resolvers/yup"
// import * as yup from "yup"
// import { Input } from "../../components/UI/Input/input"
// import { Button } from "../../components/UI/Button/button"

// const connectionOptions = [
//   "Networking",
//   "Mentorship",
//   "Partnership",
//   "Investment",
//   "Collaboration",
//   "Knowledge sharing",
// ]
// const engagementOptions = [
//   "Virtual meetings",
//   "In person meetings",
//   "Email correspondence",
//   "Project collaboration",
//   "Advisory role",
//   "Speaking engagements",
// ]

// type FormValues = {
//   connectionTypes: string[]
//   engagementTypes: string[]
//   contactInfo: {
//     phone?: string
//     linkedInUrl?: string
//     websiteUrl?: string
//     other?: string
//   }
//   isVisible: boolean
// }

// const schema: yup.ObjectSchema<FormValues> = yup.object({
//   connectionTypes: yup
//     .array()
//     .of(yup.string().required())
//     .min(1, "Please select at least one option")
//     .required(),
//   engagementTypes: yup
//     .array()
//     .of(yup.string().required())
//     .min(1, "Please select at least one option")
//     .required(),
//   contactInfo: yup.object({
//   phone: yup.string().optional(),
//   linkedInUrl: yup.string().url("Must be a valid URL").optional(),
//   websiteUrl: yup.string().url("Must be a valid URL").optional(),
//   other: yup.string().optional(),

//   }),
//   isVisible: yup.boolean().required(),
// })

// const Step3_TheConnectionYouAreSeeking: React.FC<{
//   nextStep: () => void
//   prevStep: () => void
//   handleDataChange: (data: FormValues) => void
//   initialData: Partial<FormValues>
// }> = ({ nextStep, prevStep, handleDataChange, initialData }) => {
//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm<FormValues>({
//     resolver: yupResolver(schema),
//     defaultValues: {
//       connectionTypes: [],
//       engagementTypes: [],
//       contactInfo: {
//         phone: "",
//         linkedInUrl: "",
//         websiteUrl: "",
//         other: "",
//       },
//       isVisible: false,
//       ...initialData,
//     },
//   })

//   const onSubmit = (data: FormValues) => {
//     handleDataChange(data)
//     nextStep()
//   }

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="max-w-md mx-auto p-8 bg-sky-50 rounded-2xl shadow-lg space-y-6"
//       dir="rtl"
//     >
//       <h2 className="text-3xl font-bold text-sky-700 text-center mb-4">
//         The connection you are seeking
//       </h2>

//       {/* מטרת הקשר */}
//       <div>
//         <label className="text-pink-700 font-semibold block mb-2">
//           Connection Types <span className="text-red-600">*</span>
//         </label>
//           <p className="text-red-500 text-[11.5px] mb-0">Please select at least one option</p>
//         <div className="grid grid-cols-2 gap-x-6 gap-y-2 mb-1">
//           {connectionOptions.map((option) => (
//             <label
//               key={option}
//               className="flex items-center gap-2 cursor-pointer select-none text-pink-700"
//             >
//               <input
//                 type="checkbox"
//                 value={option}
//                 {...register("connectionTypes")}
//                 className="accent-pink-600"
//               />
//               <span>{option}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* סוגי מעורבות */}
//       <div>
//         <label className="text-pink-700 font-semibold block mb-2">
//           Engagement Types <span className="text-red-600">*</span>
//         </label>
//         <p className="text-red-500 text-[11.5px] mb-0">Please select at least one option</p>
//         <div className="grid grid-cols-2 gap-x-6 gap-y-2 mb-1">
//           {engagementOptions.map((option) => (
//             <label
//               key={option}
//               className="flex items-center gap-2 cursor-pointer select-none text-pink-700"
//             >
//               <input
//                 type="checkbox"
//                 value={option}
//                 {...register("engagementTypes")}
//                 className="accent-pink-600"
//               />
//               <span>{option}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* פרטי קשר */}
//       <div className="space-y-4">
//         <div>
//           <label className="text-sky-800 font-semibold" htmlFor="phone">
//             Phone
//           </label>
//           <Input
//             id="phone"
//             type="text"
//             {...register("contactInfo.phone")}
//             placeholder="Enter phone number"
//             className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600 flex-1"

//           />
//         </div>

//         <div>
//           <label className="text-sky-800 font-semibold" htmlFor="linkedInUrl">
//             LinkedIn URL 
//           </label>
//           <Input
//             id="linkedInUrl"
//             type="text"
//             {...register("contactInfo.linkedInUrl")}
//             placeholder="Enter LinkedIn profile URL"
//             className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600 flex-1"

//           />
//           {errors.contactInfo?.linkedInUrl && (
//             <p className="text-red-500 text-sm">
//               {errors.contactInfo.linkedInUrl.message}
//             </p>
//           )}
//         </div>

//         <div>
//           <label className="text-sky-800 font-semibold" htmlFor="websiteUrl">
//             Website URL 
//           </label>
//           <Input
//             id="websiteUrl"
//             type="text"
//             {...register("contactInfo.websiteUrl")}
//             placeholder="Enter your website"
//             className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600 flex-1"

//           />
//           {errors.contactInfo?.websiteUrl && (
//             <p className="text-red-500 text-sm">
//               {errors.contactInfo.websiteUrl.message}
//             </p>
//           )}
//         </div>

//         <div>
//           <label className="text-sky-800 font-semibold" htmlFor="other">
//             Other Contact 
//           </label>
//           <Input
//             id="other"
//             type="text"
//             {...register("contactInfo.other")}
//             placeholder="Other contact method"
//              className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600 flex-1"

//           />
//           {errors.contactInfo?.other && (
//             <p className="text-red-500 text-sm">{errors.contactInfo.other.message}</p>
//           )}
//         </div>
//       </div>

//       {/* פרופיל ציבורי - toggle switch עם טקסט בצבע אחיד וקרוב */}
//       <div className="flex items-center gap-3 mt-6">
//         <input
//           type="checkbox"
//           id="isVisible"
//           {...register("isVisible")}
//           className="relative w-12 h-6 rounded-full appearance-none bg-gray-300 cursor-pointer checked:bg-pink-600 transition-colors duration-300"
//         />
//         <label
//           htmlFor="isVisible"
//           className="text-sky-800 font-semibold cursor-pointer select-none"
//           style={{ userSelect: "none" }}
//         >
//           Display my profile publicly
//         </label>

//         <style>{`
//           input[type="checkbox"].relative::before {
//             content: "";
//             position: absolute;
//             top: 0.15rem;
//             left: 0.15rem;
//             width: 1.5rem;
//             height: 1.5rem;
//             background: white;
//             border-radius: 9999px;
//             transition: transform 0.3s ease;
//           }
//           input[type="checkbox"].relative:checked::before {
//             transform: translateX(1.5rem);
//           }
//         `}</style>
//       </div>

//       {/* כפתורים */}
//       <div className="flex flex-row-reverse justify-between pt-4">
//         <Button
//           type="button"
//           variant="outline"
//           onClick={prevStep}
//           size="lg"
//           className="px-6 py-2 rounded-xl"
//         >
//           Back
//         </Button>
//         <Button
//           type="submit"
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

// export default Step3_TheConnectionYouAreSeeking
import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Input } from "../../components/UI/Input/input"
import { Button } from "../../components/UI/Button/button"

const connectionOptions = [
  "Networking",
  "Mentorship",
  "Partnership",
  "Investment",
  "Collaboration",
  "Knowledge sharing",
]
const engagementOptions = [
  "Virtual meetings",
  "In person meetings",
  "Email correspondence",
  "Project collaboration",
  "Advisory role",
  "Speaking engagements",
]

type FormValues = {
  connectionTypes: string[]
  engagementTypes: string[]
  contactInfo: {
    phone?: string
    linkedInUrl?: string
    websiteUrl?: string
    other?: string
  }
  isVisible: boolean
}

const schema: yup.ObjectSchema<FormValues> = yup.object({
  connectionTypes: yup
    .array()
    .of(yup.string().required())
    .min(1, "Please select at least one option")
    .required(),
  engagementTypes: yup
    .array()
    .of(yup.string().required())
    .min(1, "Please select at least one option")
    .required(),
  contactInfo: yup.object({
    phone: yup.string().optional(),
    linkedInUrl: yup.string().url("Must be a valid URL").optional(),
    websiteUrl: yup.string().url("Must be a valid URL").optional(),
    other: yup.string().optional(),
  }),
  isVisible: yup.boolean().required(),
})

const Step3_TheConnectionYouAreSeeking: React.FC<{
  nextStep: () => void
  prevStep: () => void
  handleDataChange: (data: FormValues) => void
  initialData: Partial<FormValues>
}> = ({ nextStep, prevStep, handleDataChange, initialData }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      connectionTypes: [],
      engagementTypes: [],
      contactInfo: {
        phone: "",
        linkedInUrl: "",
        websiteUrl: "",
        other: "",
      },
      isVisible: false,
      ...initialData,
    },
  })

  // מצב לפתיחת/סגירת חלון המודל
  const [isModalOpen, setIsModalOpen] = useState(false)
  // שמירת נתוני הטופס לאישור לפני המעבר
  const [formData, setFormData] = useState<FormValues | null>(null)

  // פונקציית שליחה ראשונית – פותחת את חלון האישור
  const onSubmit = (data: FormValues) => {
    setFormData(data)
    setIsModalOpen(true)
  }

  // אישור בתוך החלון – ממשיך לשלב הבא עם הנתונים
  const handleConfirm = () => {
    if (formData) {
      handleDataChange(formData)
      nextStep()
      setIsModalOpen(false)
    }
  }

  // ביטול וסגירת החלון
  const handleCancel = () => {
    setIsModalOpen(false)
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md mx-auto p-8 bg-sky-50 rounded-2xl shadow-lg space-y-6"
        dir="rtl"
      >
        <h2 className="text-3xl font-bold text-sky-700 text-center mb-4">
          The connection you are seeking
        </h2>

        {/* מטרת הקשר */}
        <div>
          <label className="text-pink-700 font-semibold block mb-2">
            Connection Types <span className="text-red-600">*</span>
          </label>
          <p className="text-red-500 text-[11.5px] mb-0">
            Please select at least one option
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 mb-1">
            {connectionOptions.map((option) => (
              <label
                key={option}
                className="flex items-center gap-2 cursor-pointer select-none text-pink-700"
              >
                <input
                  type="checkbox"
                  value={option}
                  {...register("connectionTypes")}
                  className="accent-pink-600"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          {errors.connectionTypes && (
            <p className="text-red-500 text-sm">{errors.connectionTypes.message}</p>
          )}
        </div>

        {/* סוגי מעורבות */}
        <div>
          <label className="text-pink-700 font-semibold block mb-2">
            Engagement Types <span className="text-red-600">*</span>
          </label>
          <p className="text-red-500 text-[11.5px] mb-0">
            Please select at least one option
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 mb-1">
            {engagementOptions.map((option) => (
              <label
                key={option}
                className="flex items-center gap-2 cursor-pointer select-none text-pink-700"
              >
                <input
                  type="checkbox"
                  value={option}
                  {...register("engagementTypes")}
                  className="accent-pink-600"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          {errors.engagementTypes && (
            <p className="text-red-500 text-sm">{errors.engagementTypes.message}</p>
          )}
        </div>

        {/* פרטי קשר */}
        <div className="space-y-4">
          <div>
            <label className="text-sky-800 font-semibold" htmlFor="phone">
              Phone
            </label>
            <Input
              id="phone"
              type="text"
              {...register("contactInfo.phone")}
              placeholder="Enter phone number"
              className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600 flex-1"
            />
          </div>

          <div>
            <label className="text-sky-800 font-semibold" htmlFor="linkedInUrl">
              LinkedIn URL
            </label>
            <Input
              id="linkedInUrl"
              type="text"
              {...register("contactInfo.linkedInUrl")}
              placeholder="Enter LinkedIn profile URL"
              className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600 flex-1"
            />
            {errors.contactInfo?.linkedInUrl && (
              <p className="text-red-500 text-sm">
                {errors.contactInfo.linkedInUrl.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sky-800 font-semibold" htmlFor="websiteUrl">
              Website URL
            </label>
            <Input
              id="websiteUrl"
              type="text"
              {...register("contactInfo.websiteUrl")}
              placeholder="Enter your website"
              className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600 flex-1"
            />
            {errors.contactInfo?.websiteUrl && (
              <p className="text-red-500 text-sm">
                {errors.contactInfo.websiteUrl.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sky-800 font-semibold" htmlFor="other">
              Other Contact
            </label>
            <Input
              id="other"
              type="text"
              {...register("contactInfo.other")}
              placeholder="Other contact method"
              className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600 flex-1"
            />
            {errors.contactInfo?.other && (
              <p className="text-red-500 text-sm">{errors.contactInfo.other.message}</p>
            )}
          </div>
        </div>

        {/* פרופיל ציבורי - toggle switch */}
        <div className="flex items-center gap-3 mt-6">
          <input
            type="checkbox"
            id="isVisible"
            {...register("isVisible")}
            className="relative w-12 h-6 rounded-full appearance-none bg-gray-300 cursor-pointer checked:bg-pink-600 transition-colors duration-300"
          />
          <label
            htmlFor="isVisible"
            className="text-sky-800 font-semibold cursor-pointer select-none"
            style={{ userSelect: "none" }}
          >
            Display my profile publicly
          </label>

          <style>{`
            input[type="checkbox"].relative::before {
              content: "";
              position: absolute;
              top: 0.15rem;
              left: 0.15rem;
              width: 1.5rem;
              height: 1.5rem;
              background: white;
              border-radius: 9999px;
              transition: transform 0.3s ease;
            }
            input[type="checkbox"].relative:checked::before {
              transform: translateX(1.5rem);
            }
          `}</style>
        </div>

        {/* כפתורים */}
        <div className="flex flex-row-reverse justify-between pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={prevStep}
            size="lg"
            className="px-6 py-2 rounded-xl"
          >
            Back
          </Button>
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

      {/* מודל אישור */}
      {isModalOpen && (
  <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
    <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg text-sky-800">
      <h3 className="text-xl font-semibold mb-4 text-sky-800">
  Congratulations on joining!
</h3>
<p className="mb-6 text-sky-800">
  Your information has been saved successfully. You can now continue.
</p>
      <div className="flex justify-end gap-4">
        <button
          onClick={handleCancel}
          className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-sky-800"
        >
          Cancel
        </button>
        <button
          onClick={handleConfirm}
          className="px-4 py-2 rounded bg-pink-600 text-white hover:bg-pink-700"
        >
          OK
        </button>
      </div>
    </div>
  </div>
)}

    </>
  )
}

export default Step3_TheConnectionYouAreSeeking
