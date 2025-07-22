
import React, { useState } from "react";
import axios from "axios";

interface FormData {
  step1: {
    name: string;
    projectLink: string;
    image?: File | string;
    previewUrl?: string;
  };
  step2: {
    role_description: string;
    countryRegion: string;
    valueSentence: string;
    keywords: string[];
    currentChallenge: string;
  };
  
  step3: {
    connectionTypes: string[];
    engagementTypes: string[];
    contactInfo: {
      phone: string;
      linkedInUrl: string;
      websiteUrl: string;
      other: string;
    };
    isVisible: boolean;
  };
}

interface Props {
  formData: FormData;
  prevStep: () => void;
  setStep: (stepNumber: number) => void;
}

const ReviewAndSubmitStep: React.FC<Props> = ({ formData, prevStep, setStep }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ field: string; message: string }[]>([]);

  const { step1, step2, step3 } = formData;

  const isFormValid = () => {
    return (
      step1.name.trim() &&
      step2.role_description.trim() &&
      step2.countryRegion.trim() &&
      step2.valueSentence.trim() &&
      step2.keywords.length > 0 &&
      step2.currentChallenge.trim() &&
      step3.connectionTypes.length > 0 &&
      step3.engagementTypes.length > 0
    );
  };

  const handleSubmit = async () => {
    if (!isFormValid()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");
    setFieldErrors([]);
 try {
   const user_id = localStorage.getItem("userId");
    if (!user_id) {
      setErrorMessage("User ID is missing. Please log in.");
      setIsSubmitting(false);
      return;
    }
   
      if (formData.step1.image instanceof File) {
        const form = new FormData();
        form.append("user_id", user_id);

        form.append("image", formData.step1.image);
        form.append("full_name", formData.step1.name);
        form.append("project_link", formData.step1.projectLink);

        form.append("role_description", formData.step2.role_description);
        form.append("country_region", formData.step2.countryRegion);
        form.append("value_sentence", formData.step2.valueSentence);
        form.append("keywords", JSON.stringify(formData.step2.keywords));
        form.append("current_challenge", formData.step2.currentChallenge);

        form.append("connection_types", JSON.stringify(formData.step3.connectionTypes));
        form.append("engagement_types", JSON.stringify(formData.step3.engagementTypes));
        form.append("is_visible", String(formData.step3.isVisible));

        const response = await axios.post("http://localhost:3001/api/profile", form, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        setSuccessMessage(response.data.message || "Profile submitted successfully!");
        
        // ניקוי localStorage אחרי שמירה מוצלחת
        const userId = localStorage.getItem('userId') || 'anonymous';
        const draftKey = `profile_form_draft_${userId}`;
        localStorage.removeItem(draftKey);
        localStorage.removeItem(`${draftKey}_last_saved`);
        
        console.log(`🗑️ נוקה localStorage עבור ${draftKey} אחרי שמירה מוצלחת`);
      } else {
        const flattenedData = {
          user_id: user_id,
          full_name: formData.step1.name,
          project_link: formData.step1.projectLink,
          image: typeof formData.step1.image === "string" ? formData.step1.image : undefined,
          role_description: formData.step2.role_description,
          country_region: formData.step2.countryRegion,
          value_sentence: formData.step2.valueSentence,
          keywords: formData.step2.keywords,
          current_challenge: formData.step2.currentChallenge,
          connection_types: formData.step3.connectionTypes,
          engagement_types: formData.step3.engagementTypes,
          is_visible: formData.step3.isVisible,
        };

        const response = await axios.post("http://localhost:3001/api/profile", flattenedData);
        setSuccessMessage(response.data.message || "Profile submitted successfully!");
        
        // ניקוי localStorage אחרי שמירה מוצלחת
        const userId = localStorage.getItem('userId') || 'anonymous';
        const draftKey = `profile_form_draft_${userId}`;
        localStorage.removeItem(draftKey);
        localStorage.removeItem(`${draftKey}_last_saved`);
        
        console.log(`🗑️ נוקה localStorage עבור ${draftKey} אחרי שמירה מוצלחת`);
      }
    } catch (err: any) {
      if (err.response?.data?.errors && Array.isArray(err.response.data.errors)) {
        setErrorMessage("Validation failed");
        setFieldErrors(err.response.data.errors);
      } else if (err.response?.data?.error) {
        setErrorMessage(err.response.data.error);
      } else if (err.request) {
        setErrorMessage("Could not connect to the server. Please check your internet connection.");
      } else {
        setErrorMessage("An unexpected error occurred.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      <h2 className="text-3xl font-oswald text-primary text-center font-bold">🎯 Review & Submit</h2>

      {/* STEP 1 - BASIC INFO */}
      <section className="bg-gray-100 p-6 rounded-md shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-oswald text-primary font-bold">🧍 Basic Information</h3>
          <button onClick={() => setStep(1)} className="text-sm text-blue-600 hover:underline">
            ✏️ Edit
          </button>
        </div>
        <div className="flex items-center gap-5">
          {step1.image && (
            <img
              src={typeof step1.image === "string" ? step1.image : URL.createObjectURL(step1.image)}
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover border border-gray-300"
            />
          )}
          <div className="space-y-1 text-gray-700">
            <p><strong>Name:</strong> {step1.name}</p>
            <p>
              <strong>Project Link:</strong>{" "}
              <a href={step1.projectLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                {step1.projectLink}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* STEP 2 - VALUE */}
      <section className="bg-gray-100 p-6 rounded-md shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-oswald text-primary font-bold">💼 The Value You Bring</h3>
          <button onClick={() => setStep(2)} className="text-sm text-blue-600 hover:underline">
            ✏️ Edit
          </button>
        </div>
        <div className="text-gray-700 space-y-1">
          <p><strong>Role Description:</strong> {step2.role_description}</p>
          <p><strong>Region:</strong> {step2.countryRegion}</p>
          <p><strong>Value Sentence:</strong> {step2.valueSentence}</p>
          <p><strong>Keywords:</strong> {step2.keywords.join(", ")}</p>
          <p><strong>Current Challenge:</strong> {step2.currentChallenge}</p>
        </div>
      </section>

      {/* STEP 3 - CONNECTION */}
      <section className="bg-gray-100 p-6 rounded-md shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-oswald text-primary font-bold">🤝 Connection Preferences</h3>
          <button onClick={() => setStep(3)} className="text-sm text-blue-600 hover:underline">
            ✏️ Edit
          </button>
        </div>
        <div className="text-gray-700 space-y-1">
          <p><strong>Connection Types:</strong> {step3.connectionTypes.join(", ")}</p>
          <p><strong>Engagement Types:</strong> {step3.engagementTypes.join(", ")}</p>
          <p><strong>Phone:</strong> {step3.contactInfo.phone}</p>
          <p><strong>LinkedIn:</strong> {step3.contactInfo.linkedInUrl}</p>
          <p><strong>Website:</strong> {step3.contactInfo.websiteUrl}</p>
          <p><strong>Other Contact:</strong> {step3.contactInfo.other}</p>
          <p><strong>Profile Visibility:</strong> {step3.isVisible ? "Public" : "Private"}</p>
        </div>
      </section>

      {/* Status Messages */}
      {successMessage && (
        <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-2 rounded">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded space-y-1">
          <h4 className="font-semibold">{errorMessage}</h4>
          {fieldErrors.length > 0 && (
            <ul className="list-disc list-inside">
              {fieldErrors.map(({ field, message }, idx) => (
                <li key={idx}>
                  <strong>{field}:</strong> {message}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="flex justify-between">
        <button onClick={prevStep} className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400">
          ⬅️ Back
        </button>
        <button
          onClick={handleSubmit}
          className={`px-6 py-2 rounded text-white ${isSubmitting ? "bg-gray-400" : "bg-primary hover:bg-primary-dark"}`}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit ✅"}
        </button>
      </div>
    </div>
  );
};

export default ReviewAndSubmitStep;
