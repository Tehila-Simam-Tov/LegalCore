// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import {
//   Form,
//   FormItem,
//   FormLabel,
//   FormControl,
//   FormMessage,
//   FormField,
// } from "../components/UI/Forms/forms";
// import { Input } from "../components/UI/Input/input";
// import { Button } from "../components/UI/Button/button";
// import { getAllContent, updateContent } from "../services/contentServise";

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

// const LoadingDots: React.FC = () => {
//   return (
//     <div className="flex justify-center items-center gap-3 py-10">
//       {[0, 1, 2].map((i) => (
//         <span
//           key={i}
//           className="dot"
//           style={{ animationDelay: `${i * 0.3}s` }}
//         />
//       ))}
//       <style>{`
//         .dot {
//           width: 12px;
//           height: 12px;
//           background-color: white;
//           border-radius: 50%;
//           transform: scale(1);
//           animation: pulseScale 1.2s infinite ease-in-out;
//         }
//         @keyframes pulseScale {
//           0%, 100% {
//             transform: scale(0.8);
//             opacity: 0.3;
//           }
//           50% {
//             transform: scale(1.8);
//             opacity: 1;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export const EditArticlePage: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const form = useForm<FormValues>();

//   const [loading, setLoading] = useState(true);
//   const [serverError, setServerError] = useState<string | null>(null);

//   useEffect(() => {
//     if (!id) return;

//     const fetchArticle = async () => {
//       try {
//         const allItems = await getAllContent();
//         const item = allItems.find((c) => c.id === id);
//         if (!item) {
//           setServerError("Article not found");
//           setLoading(false);
//           return;
//         }

//         form.setValue("title", item.title);
//         form.setValue("description", item.description);
//         form.setValue("category", item.category);
//         form.setValue("type", item.type);
//         form.setValue("status", item.status);
//         form.setValue("tags", item.tags.join(", "));
//         form.setValue("language", item.metadata.language);
//       } catch {
//         setServerError("Error loading article");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchArticle();
//   }, [id, form]);

//   const onSubmit = async (data: FormValues) => {
//     if (!id) return;

//     const tagsArray = data.tags
//       .split(",")
//       .map((t) => t.trim())
//       .filter(Boolean);

//     const updates = {
//       title: data.title,
//       description: data.description,
//       category: data.category,
//       type: data.type,
//       status: data.status,
//       tags: tagsArray,
//       metadata: { language: data.language },
//     };

//     const updated = await updateContent(id, updates);
//     if (updated) {
//       alert("Article updated successfully");
//       navigate("/knowledge-hub");
//     } else {
//       alert("Update failed");
//     }
//   };

//   if (loading) return <LoadingDots />;
//   if (serverError)
//     return <p className="text-destructive text-center mt-10">{serverError}</p>;

//   return (
//     <Form {...form}>
//       <form
//         onSubmit={form.handleSubmit(onSubmit)}
//         className="max-w-xl mx-auto p-6 bg-card/80 rounded-lg shadow-md space-y-6 text-white"
//       >
//         <h1 className="text-2xl font-semibold mb-4 text-center">Edit Article</h1>

//         <FormField
//           control={form.control}
//           name="title"
//           rules={{ required: "Title is required" }}
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Title</FormLabel>
//               <FormControl>
//                 <Input placeholder="Enter article title" {...field} />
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
//                   placeholder="Short summary of the article"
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

//         <Button type="submit" variant="default" size="lg" className="w-full">
//           Update Article
//         </Button>
//       </form>
//     </Form>
//   );
// };

export default {}