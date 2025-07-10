// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import {
//   Form,
//   FormItem,
//   FormLabel,
//   FormControl,
//   FormMessage,
//   FormField,
// } from "../components/UI/Forms/forms"; // Adjust this import path to your actual location
// import { Input } from "../components/UI/Input/input";
// import { Button } from "../components/UI/Button/button";

// export enum ContentCategory {
//   RESEARCH_PAPERS = "research_papers",
//   INDUSTRY_NEWS = "industry_news",
//   CASE_STUDIES = "case_studies",
//   TOOLKITS_GUIDES = "toolkits_guides",
//   WEBINARS = "webinars",
// }

// export enum ContentStatus {
//   DRAFT = "draft",
//   PUBLISHED = "published",
//   ARCHIVED = "archived",
// }

// export enum ContentType {
//   ARTICLE = "article",
//   LINK = "link",
//   DOCUMENT = "document",
//   VIDEO = "video",
//   WEBINAR = "webinar",
// }

// type FormValues = {
//   title: string;
//   description: string;
//   category: ContentCategory;
//   type: ContentType;
//   status: ContentStatus;
//   tags: string;
//   language: string;
// };

// export const AddArticlePage: React.FC = () => {
//   const form = useForm<FormValues>({
//     defaultValues: {
//       category: ContentCategory.RESEARCH_PAPERS,
//       type: ContentType.ARTICLE,
//       status: ContentStatus.DRAFT,
//       language: "en",
//     },
//   });

//   const [loading, setLoading] = useState(false);
//   const [submitError, setSubmitError] = useState<string | null>(null);
//   const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

//   const onSubmit = async (data: FormValues) => {
//     setLoading(true);
//     setSubmitError(null);
//     setSubmitSuccess(null);

//     const tagsArray = data.tags
//       .split(",")
//       .map((t) => t.trim())
//       .filter(Boolean);

//     const newArticle = {
//       ...data,
//       tags: tagsArray,
//     };

//     try {
//       const response = await fetch("/api/content", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(newArticle),
//       });

//       if (!response.ok) {
//         throw new Error("Failed to create content");
//       }

//       await response.json();
//       setSubmitSuccess("Article saved successfully!");
//       form.reset();
//     } catch (error: any) {
//       setSubmitError(error.message || "Error saving article");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Form {...form}>
//       <form
//         onSubmit={form.handleSubmit(onSubmit)}
//         className="max-w-xl mx-auto p-6 bg-card/80 rounded-lg shadow-md space-y-6 text-white"
//       >
//         <h1 className="text-2xl font-semibold mb-4">Add New Article</h1>

//         <FormField
//           control={form.control}
//           name="title"
//           rules={{ required: "Title is required" }}
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Title</FormLabel>
//               <FormControl>
//                 <Input placeholder="e.g. Legal Tech Innovations" {...field} />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="description"
//           rules={{ required: "Description is required" }}
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Description</FormLabel>
//               <FormControl>
//                 <textarea
//                   rows={4}
//                   className="w-full rounded-md bg-white/10 border border-input px-3 py-2 text-white placeholder:text-gray-300 resize-none"
//                   placeholder="Summarize the article content in a few sentences"
//                   {...field}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         {([
//           { name: "category", label: "Category", options: ContentCategory },
//           { name: "type", label: "Type", options: ContentType },
//           { name: "status", label: "Status", options: ContentStatus },
//         ] as const).map(({ name, label, options }) => (
//           <FormField
//             key={name}
//             control={form.control}
//             name={name}
//             rules={{ required: `${label} is required` }}
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>{label}</FormLabel>
//                 <FormControl>
//                   <select
//                     {...field}
//                     className="w-full rounded-md bg-white/10 border border-input px-3 py-2 text-white"
//                   >
//                     {Object.entries(options).map(([key, value]) => (
//                       <option key={key} value={value} className="text-black">
//                         {value.replace(/_/g, " ")}
//                       </option>
//                     ))}
//                   </select>
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//         ))}

//         <FormField
//           control={form.control}
//           name="tags"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Tags</FormLabel>
//               <FormControl>
//                 <Input placeholder="e.g. AI, Capital Markets" {...field} />
//               </FormControl>
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="language"
//           rules={{ required: "Language is required" }}
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Language</FormLabel>
//               <FormControl>
//                 <Input placeholder="en / he" {...field} />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         {submitError && (
//           <p className="text-destructive font-medium">{submitError}</p>
//         )}
//         {submitSuccess && (
//           <p className="text-green-500 font-medium">{submitSuccess}</p>
//         )}

//         <Button
//           type="submit"
//           variant="default"
//           size="lg"
//           disabled={loading}
//           className="w-full"
//         >
//           {loading ? "Saving..." : "Save Article"}
//         </Button>
//       </form>
//     </Form>
//   );
// };


import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
} from "../components/UI/Forms/forms";
import { Input } from "../components/UI/Input/input";
import { Button } from "../components/UI/Button/button";

export enum ContentCategory {
  RESEARCH_PAPERS = "research_papers",
  INDUSTRY_NEWS = "industry_news",
  CASE_STUDIES = "case_studies",
  TOOLKITS_GUIDES = "toolkits_guides",
  WEBINARS = "webinars",
}

export enum ContentStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

export enum ContentType {
  ARTICLE = "article",
  LINK = "link",
  DOCUMENT = "document",
  VIDEO = "video",
  WEBINAR = "webinar",
}

type FormValues = {
  title: string;
  description: string;
  category: ContentCategory;
  type: ContentType;
  status: ContentStatus;
  tags: string;
  language: string;
  externalurl?: string;
  downloadurl?: string;
  videolength?: number;
  webinardate?: string;
};

export const AddArticlePage: React.FC = () => {
  const form = useForm<FormValues>({
    defaultValues: {
      category: ContentCategory.RESEARCH_PAPERS,
      type: ContentType.ARTICLE,
      status: ContentStatus.DRAFT,
      language: "en",
    },
  });

  const { watch } = form;
  const selectedType = watch("type");

  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    const tagsArray = data.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const newArticle = {
      ...data,
      tags: tagsArray,
    };

    try {
      const response = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newArticle),
      });

      if (!response.ok) {
        throw new Error("Failed to create content");
      }

      await response.json();
      setSubmitSuccess("Article saved successfully!");
      form.reset();
    } catch (error: any) {
      setSubmitError(error.message || "Error saving article");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="max-w-xl mx-auto p-6 bg-card/80 rounded-lg shadow-md space-y-6 text-white"
      >
        <h1 className="text-2xl font-semibold mb-4">Add New Article</h1>

        {/* Title */}
        <FormField
          control={form.control}
          name="title"
          rules={{ required: "Title is required" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Legal Tech Innovations" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Description */}
        <FormField
          control={form.control}
          name="description"
          rules={{ required: "Description is required" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <textarea
                  rows={4}
                  className="w-full rounded-md bg-white/10 border border-input px-3 py-2 text-white placeholder:text-gray-300 resize-none"
                  placeholder="Summarize the article content"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Select fields */}
        {([
          { name: "category", label: "Category", options: ContentCategory },
          { name: "type", label: "Type", options: ContentType },
          { name: "status", label: "Status", options: ContentStatus },
        ] as const).map(({ name, label, options }) => (
          <FormField
            key={name}
            control={form.control}
            name={name}
            rules={{ required: `${label} is required` }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{label}</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    className="w-full rounded-md bg-white/10 border border-input px-3 py-2 text-white"
                  >
                    {Object.entries(options).map(([key, value]) => (
                      <option key={key} value={value} className="text-black">
                        {value.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        {/* Tags */}
        <FormField
          control={form.control}
          name="tags"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tags</FormLabel>
              <FormControl>
                <Input placeholder="e.g. AI, Capital Markets" {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        {/* Language */}
        <FormField
          control={form.control}
          name="language"
          rules={{ required: "Language is required" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Language</FormLabel>
              <FormControl>
                <Input placeholder="en / he" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Additional fields by type */}
        {selectedType === ContentType.LINK && (
          <FormField
            control={form.control}
            name="externalurl"
            rules={{ required: "URL is required for link type" }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>External URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {selectedType === ContentType.DOCUMENT && (
          <FormField
            control={form.control}
            name="downloadurl"
            rules={{ required: "Document URL is required" }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Document Download URL</FormLabel>
                <FormControl>
                  <Input placeholder="/files/myfile.pdf" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {selectedType === ContentType.VIDEO && (
          <FormField
            control={form.control}
            name="videolength"
            rules={{ required: "Video length is required (in seconds)" }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Video Length (in seconds)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g. 300" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {selectedType === ContentType.WEBINAR && (
          <FormField
            control={form.control}
            name="webinardate"
            rules={{ required: "Webinar date is required" }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Webinar Date</FormLabel>
                <FormControl>
                  <Input type="datetime-local" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {/* Submit */}
        {submitError && (
          <p className="text-destructive font-medium">{submitError}</p>
        )}
        {submitSuccess && (
          <p className="text-green-500 font-medium">{submitSuccess}</p>
        )}

        <Button
          type="submit"
          variant="default"
          size="lg"
          disabled={loading}
          className="w-full"
        >
          {loading ? "Saving..." : "Save Article"}
        </Button>
      </form>
    </Form>
  );
};
