
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import * as z from "zod";
// import { toast } from "sonner";
// import Header from "../../components/Header";
// import Footer from "../../components/Footer";
// import { Button } from "../../components/UI/Button/button";
// import {
//   Form,
//   FormControl,
//  FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "../../components/UI/Forms/forms";
// import { Input } from "../../components/UI/Input/input";
// import { Textarea } from "../../components/UI/textarea";
// import { supabase } from "../../integrations/supabase/client";

// const formSchema = z.object({
//   name: z.string().min(2, { message: "Name must be at least 2 characters." }),
//   email: z.string().email({ message: "Please enter a valid email address." }),
//   title: z.string().min(5, { message: "Title must be at least 5 characters." }),
//   description: z.string().min(20, { message: "Please describe your idea in at least 20 characters." }),
// });

// const ContributeIdeas = () => {
//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       title: "",
//       description: "",
//     },
//   });

//   async function onSubmit(values: z.infer<typeof formSchema>) {
//     try {
//       const { error } = await supabase
//         .from("idea_contributions")
//         .insert({
//           name: values.name,
//           email: values.email,
//           title: values.title,
//           description: values.description,
//         });

//       if (error) {
//         toast.error("Failed to submit your idea. Please try again.");
//         console.error("Error submitting idea contribution:", error);
//       } else {
//         toast.success("Thank you for your brilliant idea!", {
//           description: "We've received your submission and our team will review it.",
//         });
//         form.reset();
//       }
//     } catch (error) {
//       toast.error("An unexpected error occurred. Please try again.");
//       console.error("Exception submitting idea contribution:", error);
//     }
//   }
  
//   return (
//     <div className="min-h-screen bg-background flex flex-col">
//       <Header framed={false} />
//       <main className="flex-1 pt-32 pb-20 px-6 container mx-auto">
//         <div className="text-center mb-12">
//             <h1 className="text-5xl font-bold mb-4 text-white">Contribute Ideas</h1>
//             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//                 Thank you for your interest in sharing innovative solutions. Please fill out the form below to contribute.
//             </p>
//         </div>
        
//         <div className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8">
//             <Form {...form}>
//                 <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//                     <FormField
//                         control={form.control}
//                         name="name"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Full Name</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="Jane Innovator" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="email"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Email Address</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="jane.innovator@example.com" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="title"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Idea Title</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="e.g., AI-Powered Legal Assistant for Refugees" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="description"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Idea Description</FormLabel>
//                                 <FormControl>
//                                     <Textarea placeholder="Describe your idea in detail. What problem does it solve? Who does it help?" {...field} rows={6}/>
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
//                         {form.formState.isSubmitting ? "Submitting..." : "Submit Idea"}
//                     </Button>
//                 </form>
//             </Form>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default ContributeIdeas;

// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import * as z from "zod";
// import { toast } from "sonner";
// import Header from "../../components/Header";
// import Footer from "../../components/Footer";
// import { Button } from "../../components/UI/Button/button";
// import {
//   Form,
//   FormControl,
//  FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "../../components/UI/Forms/forms";
// import { Input } from "../../components/UI/Input/input";
// import { Textarea } from "../../components/UI/textarea";
// import { supabase } from "../../integrations/supabase/client";

// const formSchema = z.object({
//   name: z.string().min(2, { message: "Name must be at least 2 characters." }),
//   email: z.string().email({ message: "Please enter a valid email address." }),
//   title: z.string().min(5, { message: "Title must be at least 5 characters." }),
//   description: z.string().min(20, { message: "Please describe your idea in at least 20 characters." }),
// });

// const ContributeIdeas = () => {
//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       title: "",
//       description: "",
//     },
//   });

//   async function onSubmit(values: z.infer<typeof formSchema>) {
//     try {
//       const { error } = await supabase
//         .from("idea_contributions")
//         .insert({
//           name: values.name,
//           email: values.email,
//           title: values.title,
//           description: values.description,
//         });

//       if (error) {
//         toast.error("Failed to submit your idea. Please try again.");
//         console.error("Error submitting idea contribution:", error);
//       } else {
//         toast.success("Thank you for your brilliant idea!", {
//           description: "We've received your submission and our team will review it.",
//         });
//         form.reset();
//       }
//     } catch (error) {
//       toast.error("An unexpected error occurred. Please try again.");
//       console.error("Exception submitting idea contribution:", error);
//     }
//   }
  
//   return (
//     <div className="min-h-screen bg-background flex flex-col">
//       <Header framed={false} />
//       <main className="flex-1 pt-32 pb-20 px-6 container mx-auto">
//         <div className="text-center mb-12">
//             <h1 className="text-5xl font-bold mb-4 text-white">Contribute Ideas</h1>
//             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//                 Thank you for your interest in sharing innovative solutions. Please fill out the form below to contribute.
//             </p>
//         </div>
        
//         <div className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8">
//             <Form {...form}>
//                 <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//                     <FormField
//                         control={form.control}
//                         name="name"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Full Name</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="Jane Innovator" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="email"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Email Address</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="jane.innovator@example.com" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="title"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Idea Title</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="e.g., AI-Powered Legal Assistant for Refugees" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="description"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Idea Description</FormLabel>
//                                 <FormControl>
//                                     <Textarea placeholder="Describe your idea in detail. What problem does it solve? Who does it help?" {...field} rows={6}/>
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
//                         {form.formState.isSubmitting ? "Submitting..." : "Submit Idea"}
//                     </Button>
//                 </form>
//             </Form>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default ContributeIdeas;
export {};