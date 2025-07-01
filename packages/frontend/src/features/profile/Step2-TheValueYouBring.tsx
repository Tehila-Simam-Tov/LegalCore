
import React from "react"
import { Input } from "../../components/UI/Input/input"
import { useForm, useFieldArray } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import { X } from "lucide-react"
import { Button } from "../../components/UI/Button/button"

type KeywordItem = { value: string }

type FormValues = {
  role_description: string
  countryRegion: string
  valueSentence: string
  keywords: KeywordItem[]
  currentChallenge: string
}

const schema = yup.object({
  role_description: yup.string().required("Required"),
  countryRegion: yup.string().required("Required"),
  valueSentence: yup.string().required("Required"),
  currentChallenge: yup.string().required("Required"),
  keywords: yup
    .array()
    .of(yup.object({ value: yup.string().required("Keyword is required") }))
    .min(1, "At least one keyword is required")
    .max(3, "You can enter up to 3 keywords")
    .required(),
})

const Step2_TheValueYouBring: React.FC<{
  nextStep: () => void
  prevStep: () => void
  handleDataChange: (data: FormValues) => void
  initialData: Partial<FormValues>
}> = ({ nextStep, prevStep, handleDataChange, initialData }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      role_description: initialData.role_description ?? "",
      countryRegion: initialData.countryRegion ?? "",
      valueSentence: initialData.valueSentence ?? "",
      currentChallenge: initialData.currentChallenge ?? "",
      keywords:
        initialData.keywords && initialData.keywords.length > 0
          ? initialData.keywords.map((k) => ({ value: k.value }))
          : [{ value: "" }],
    },
  })

  const onSubmit = (data: FormValues) => {
    handleDataChange({
      ...data,
      keywords: data.keywords.map((k) => ({ value: k.value.trim() })),
    })
    nextStep()
  }

  const { fields, append, remove } = useFieldArray({
    name: "keywords",
    control,
  })

  const keywords = watch("keywords")
  const canAddMore =
    fields.length < 3 && keywords.every((k) => k.value.trim().length > 0)

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto p-8 bg-sky-50 rounded-2xl shadow-lg space-y-6"
      dir="rtl"
    >
      <h2 className="text-3xl font-bold text-sky-700 text-center mb-4">
        The value you bring
      </h2>

      <div className="flex flex-col">
        <label className="text-sky-800 font-semibold mb-2" htmlFor="roleDescription">
          Role Description <span className="text-red-600">*</span>
        </label>
        <Input
          {...register("role_description")}
          type="text"
          id="roleDescription"
          placeholder="Enter your role description"
          className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
        />
        {errors.role_description && (
          <p className="text-red-500 text-sm mt-1">{errors.role_description.message}</p>
        )}
      </div>

      <div className="flex flex-col">
        <label className="text-sky-800 font-semibold mb-2" htmlFor="countryRegion">
          Country / Region <span className="text-red-600">*</span>
        </label>
        <Input
          {...register("countryRegion")}
          type="text"
          id="countryRegion"
          placeholder="Enter your country or region"
          className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
        />
        {errors.countryRegion && (
          <p className="text-red-500 text-sm mt-1">{errors.countryRegion.message}</p>
        )}
      </div>

      <div className="flex flex-col">
        <label className="text-sky-800 font-semibold mb-2" htmlFor="valueSentence">
          Value Sentence <span className="text-red-600">*</span>
        </label>
        <Input
          {...register("valueSentence")}
          type="text"
          id="valueSentence"
          placeholder="Enter your value sentence"
          className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
        />
        {errors.valueSentence && (
          <p className="text-red-500 text-sm mt-1">{errors.valueSentence.message}</p>
        )}
      </div>

      <div className="flex flex-col">
        <label className="text-sky-800 font-semibold mb-2" htmlFor="currentChallenge">
          Current Challenge <span className="text-red-600">*</span>
        </label>
        <Input
          {...register("currentChallenge")}
          type="text"
          id="currentChallenge"
          placeholder="Enter your current challenge"
          className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600"
        />
        {errors.currentChallenge && (
          <p className="text-red-500 text-sm mt-1">{errors.currentChallenge.message}</p>
        )}
      </div>

      <div className="flex flex-col space-y-2">
        <label className="text-sky-800 font-semibold mb-1">Keywords (max 3) <span className="text-red-600">*</span></label>

        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center gap-2">
            <Input
              {...register(`keywords.${index}.value` as const)}
              type="text"
              id={`keyword-${index}`}
              placeholder="Enter a keyword"
              className="bg-gray-100 border-sky-300 focus:ring-sky-400 focus:border-sky-600 flex-1"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => remove(index)}
              title="Remove"
              className="text-red-500 hover:text-red-700 p-0"
            >
              <X size={20} />
            </Button>
          </div>
        ))}

        {typeof errors.keywords?.message === "string" && (
          <p className="text-red-500 text-sm mt-1">{errors.keywords.message}</p>
        )}

        {canAddMore && (
          <Button
            type="button"
            variant="link"
            size="default"
            onClick={() => append({ value: "" })}
            className="text-sky-600 text-sm underline hover:text-sky-800 transition p-0"
          >
            + Add keyword
          </Button>
        )}
      </div>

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
        type="submit"
          variant="default"
          size="lg"
          className="px-6 py-2 rounded-xl"
        >
          Next
        </Button>
      </div>
    </form>
  )
}

export default Step2_TheValueYouBring
