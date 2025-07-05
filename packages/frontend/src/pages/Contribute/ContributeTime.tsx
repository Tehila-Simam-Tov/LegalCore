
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
//   FormDescription,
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
//   expertise: z.string().min(10, { message: "Please describe your expertise in at least 10 characters." }),
//   availability: z.string().min(2, { message: "Please describe your availability." }),
// });

// const ContributeTime = () => {
//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       expertise: "",
//       availability: "",
//     },
//   });

//   async function onSubmit(values: z.infer<typeof formSchema>) {
//     try {
//       const { error } = await supabase
//         .from("time_contributions")
//         .insert({
//           name: values.name,
//           email: values.email,
//           expertise: values.expertise,
//           availability: values.availability,
//         });

//       if (error) {
//         toast.error("Failed to submit your offer. Please try again.");
//         console.error("Error submitting time contribution:", error);
//       } else {
//         toast.success("Thank you for your offer!", {
//           description: "We have received your information and will be in touch shortly.",
//         });
//         form.reset();
//       }
//     } catch (error) {
//       toast.error("An unexpected error occurred. Please try again.");
//       console.error("Exception submitting time contribution:", error);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background flex flex-col">
//       <Header framed={false} />
//       <main className="flex-1 pt-32 pb-20 px-6 container mx-auto">
//         <div className="text-center mb-12">
//             <h1 className="text-5xl font-bold mb-4 text-white">Contribute Your Time</h1>
//             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//                 Thank you for your interest in volunteering as a mentor, advisor, or contributor. Please fill out the form below.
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
//                                     <Input placeholder="John Doe" {...field} />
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
//                                     <Input placeholder="john.doe@example.com" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="expertise"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Skills & Expertise</FormLabel>
//                                 <FormControl>
//                                     <Textarea placeholder="e.g., Software Development, Legal Research, Project Management" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="availability"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Availability</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="e.g., 5 hours per week, available on weekends" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
//                         {form.formState.isSubmitting ? "Submitting..." : "Submit Offer"}
//                     </Button>
//                 </form>
//             </Form>
//         </div>

//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default ContributeTime;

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
//   FormDescription,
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
//   expertise: z.string().min(10, { message: "Please describe your expertise in at least 10 characters." }),
//   availability: z.string().min(2, { message: "Please describe your availability." }),
// });

// const ContributeTime = () => {
//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       expertise: "",
//       availability: "",
//     },
//   });

//   async function onSubmit(values: z.infer<typeof formSchema>) {
//     try {
//       const { error } = await supabase
//         .from("time_contributions")
//         .insert({
//           name: values.name,
//           email: values.email,
//           expertise: values.expertise,
//           availability: values.availability,
//         });

//       if (error) {
//         toast.error("Failed to submit your offer. Please try again.");
//         console.error("Error submitting time contribution:", error);
//       } else {
//         toast.success("Thank you for your offer!", {
//           description: "We have received your information and will be in touch shortly.",
//         });
//         form.reset();
//       }
//     } catch (error) {
//       toast.error("An unexpected error occurred. Please try again.");
//       console.error("Exception submitting time contribution:", error);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background flex flex-col">
//       <Header framed={false} />
//       <main className="flex-1 pt-32 pb-20 px-6 container mx-auto">
//         <div className="text-center mb-12">
//             <h1 className="text-5xl font-bold mb-4 text-white">Contribute Your Time</h1>
//             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//                 Thank you for your interest in volunteering as a mentor, advisor, or contributor. Please fill out the form below.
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
//                                     <Input placeholder="John Doe" {...field} />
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
//                                     <Input placeholder="john.doe@example.com" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="expertise"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Skills & Expertise</FormLabel>
//                                 <FormControl>
//                                     <Textarea placeholder="e.g., Software Development, Legal Research, Project Management" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="availability"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Availability</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="e.g., 5 hours per week, available on weekends" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
//                         {form.formState.isSubmitting ? "Submitting..." : "Submit Offer"}
//                     </Button>
//                 </form>
//             </Form>
//         </div>

//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default ContributeTime;
export {};