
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
//   problemArea: z.string().min(5, { message: "Please specify the problem area." }),
//   description: z.string().min(20, { message: "Please describe the problem in at least 20 characters." }),
// });

// const ContributeProblems = () => {
//     const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       problemArea: "",
//       description: "",
//     },
//   });

//   async function onSubmit(values: z.infer<typeof formSchema>) {
//     try {
//       const { error } = await supabase
//         .from("problem_contributions")
//         .insert({
//           name: values.name,
//           email: values.email,
//           problem_area: values.problemArea,
//           description: values.description,
//         });

//       if (error) {
//         toast.error("Failed to submit the problem. Please try again.");
//         console.error("Error submitting problem contribution:", error);
//       } else {
//         toast.success("Thank you for highlighting this problem!", {
//           description: "We've received your submission and our team will look into it.",
//         });
//         form.reset();
//       }
//     } catch (error) {
//       toast.error("An unexpected error occurred. Please try again.");
//       console.error("Exception submitting problem contribution:", error);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background flex flex-col">
//       <Header framed={false} />
//       <main className="flex-1 pt-32 pb-20 px-6 container mx-auto">
//         <div className="text-center mb-12">
//             <h1 className="text-5xl font-bold mb-4 text-white">Contribute Problems</h1>
//             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//                 Help us identify legal challenges that need technological solutions. Please describe the problem below.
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
//                                     <Input placeholder="Alex Reporter" {...field} />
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
//                                     <Input placeholder="alex.reporter@example.com" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="problemArea"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Area of Law / Jurisdiction</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="e.g., Family Law in Kenya, Tenancy disputes in Berlin" {...field} />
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
//                                 <FormLabel>Problem Description</FormLabel>
//                                 <FormControl>
//                                     <Textarea placeholder="Describe the challenge in detail. Who is affected? What are the current obstacles?" {...field} rows={6}/>
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
//                         {form.formState.isSubmitting ? "Submitting..." : "Submit Problem"}
//                     </Button>
//                 </form>
//             </Form>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default ContributeProblems;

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
//   problemArea: z.string().min(5, { message: "Please specify the problem area." }),
//   description: z.string().min(20, { message: "Please describe the problem in at least 20 characters." }),
// });

// const ContributeProblems = () => {
//     const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       problemArea: "",
//       description: "",
//     },
//   });

//   async function onSubmit(values: z.infer<typeof formSchema>) {
//     try {
//       const { error } = await supabase
//         .from("problem_contributions")
//         .insert({
//           name: values.name,
//           email: values.email,
//           problem_area: values.problemArea,
//           description: values.description,
//         });

//       if (error) {
//         toast.error("Failed to submit the problem. Please try again.");
//         console.error("Error submitting problem contribution:", error);
//       } else {
//         toast.success("Thank you for highlighting this problem!", {
//           description: "We've received your submission and our team will look into it.",
//         });
//         form.reset();
//       }
//     } catch (error) {
//       toast.error("An unexpected error occurred. Please try again.");
//       console.error("Exception submitting problem contribution:", error);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background flex flex-col">
//       <Header framed={false} />
//       <main className="flex-1 pt-32 pb-20 px-6 container mx-auto">
//         <div className="text-center mb-12">
//             <h1 className="text-5xl font-bold mb-4 text-white">Contribute Problems</h1>
//             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//                 Help us identify legal challenges that need technological solutions. Please describe the problem below.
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
//                                     <Input placeholder="Alex Reporter" {...field} />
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
//                                     <Input placeholder="alex.reporter@example.com" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="problemArea"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Area of Law / Jurisdiction</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="e.g., Family Law in Kenya, Tenancy disputes in Berlin" {...field} />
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
//                                 <FormLabel>Problem Description</FormLabel>
//                                 <FormControl>
//                                     <Textarea placeholder="Describe the challenge in detail. Who is affected? What are the current obstacles?" {...field} rows={6}/>
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
//                         {form.formState.isSubmitting ? "Submitting..." : "Submit Problem"}
//                     </Button>
//                 </form>
//             </Form>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default ContributeProblems;
export {};