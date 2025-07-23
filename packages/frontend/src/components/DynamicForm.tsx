
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "./UI/Forms/forms";
import { Input } from "./UI/Input/input";
import { Textarea } from "./UI/textarea";
import { Button } from "./UI/Button/button";
import { useForm } from "react-hook-form";
import { toast } from "../components/UI/use-toast"; // Ensure this path is correct

import { supabase } from "../integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

type Field = {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  validation?: any;
};

type Props = {
  fields: Field[];
  formType: string;
};

const DynamicForm: React.FC<Props> = ({ fields, formType }) => {
  const defaultValues = Object.fromEntries(fields.map((f) => [f.name, ""]));
  const form = useForm({ defaultValues });
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmailNotification = async (
    data: Record<string, any>,
    formType: string
  ) => {
    const fullName =
      data.name ||
      [data.firstName, data.lastName].filter(Boolean).join(" ") ||
      "NoName";

    const subject = `Contact from ${formType} ${fullName}`;

    try {
      await axios.post("http://localhost:3001/api/contact", {
        name: subject,
        email: data.email || "no-reply@example.com",
        message: JSON.stringify(data, null, 2),
      });
      console.log("✅ Email sent successfully for", formType);
    } catch (error) {
      console.error("❌ Failed to send email:", error);
      // We are no longer showing a toast for email failure specifically,
      // as the main form submission toast will cover general errors.
    }
  };

  // --- Submit functions for each form type ---
  // Each function will now only handle the Supabase insert and throw an error if it fails.
  // Success toasts will be handled by the central onSubmitHandler.

  const handleContactSubmit = async (data: Record<string, any>) => {
    const { error } = await supabase.from("contact_submissions").insert({
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      organization: data.organization || null,
      message: data.message,
    });

    if (error) {
      console.error("Supabase insert error (contact):", error);
      throw error; // Throw error for central handling
    }
  };

  const handleConnectionsSubmit = async (data: Record<string, any>) => {
    const { error } = await supabase.from("connection_contributions").insert({
      your_name: data.yourName,
      your_email: data.yourEmail,
      connection_name: data.connectionName,
      connection_contact: data.connectionContact,
      reason: data.reason,
    });

    if (error) {
      console.error("Supabase insert error (connections):", error);
      throw error;
    }
  };

  const handleTimeSubmit = async (data: Record<string, any>) => {
    const { error } = await supabase.from("time_contributions").insert({
      name: data.name,
      email: data.email,
      expertise: data.expertise,
      availability: data.availability,
    });

    if (error) {
      console.error("Supabase insert error (time):", error);
      throw error;
    }
  };

  const handleTreatyIndividualSubmit = async (data: Record<string, any>) => {
    const { error } = await supabase.from("atj_treaty_signatories").insert({
      name: data.name,
      country: data.country,
      type: "individual",
    });

    if (error) {
      console.error("Supabase insert error (treaty individual):", error);
      throw error;
    }
    navigate("/atj-treaty"); // Navigation still happens here
  };

  const handleTreatyOrganizationSubmit = async (data: Record<string, any>) => {
    const { error } = await supabase.from("atj_treaty_signatories").insert({
      name: data.name,
      country: data.country,
      type: "organization",
      representative_name: data.representative_name,
      representative_title: data.representative_title,
    });

    if (error) {
      console.error("Supabase insert error (treaty organization):", error);
      throw error;
    }
  };

  const handleContactEmailSubmit = async (data: Record<string, any>) => {
    try {
      await axios.post("http://localhost:3001/api/contact", data);
    } catch (error) {
      console.error("Axios email send error:", error);
      throw error; // Throw error for central handling
    }
  };

  const handleProblemsSubmit = async (data: Record<string, any>) => {
    const { error } = await supabase.from("problem_contributions").insert({
      name: data.name,
      email: data.email,
      problem_area: data.problemArea,
      description: data.description,
    });

    if (error) {
      console.error("Supabase insert error (problems):", error);
      throw error;
    }
  };

  const handleIdeasSubmit = async (data: Record<string, any>) => {
    const { error } = await supabase.from("idea_contributions").insert({
      name: data.name,
      email: data.email,
      title: data.title,
      description: data.description,
    });

    if (error) {
      console.error("Supabase insert error (ideas):", error);
      throw error;
    }
  };

  const rawFormHandlers: Record<string, (data: Record<string, any>) => Promise<void>> = {
    time: handleTimeSubmit,
    problems: handleProblemsSubmit,
    ideas: handleIdeasSubmit,
    connections: handleConnectionsSubmit,
    treaty_individual: handleTreatyIndividualSubmit,
    treaty_organization: handleTreatyOrganizationSubmit,
    contact: handleContactSubmit,
    contactEmail: handleContactEmailSubmit,
  };

  // Automatic wrapping - send email after each normal submission
  const formHandlers: typeof rawFormHandlers = Object.fromEntries(
    Object.entries(rawFormHandlers).map(([key, handler]) => [
      key,
      async (data: Record<string, any>) => {
        await handler(data); // normal submission (to Supabase etc.)
        await sendEmailNotification(data, key); // send email (separate error handling for email, but won't stop the flow)
      },
    ])
  );

  // --- Custom success messages based on form type ---
  const successMessages: Record<string, string> = {
    time: "Thank you for offering your time! Your submission has been received successfully.",
    problems: "Thank you for sharing this problem. We will review it thoroughly.",
    ideas: "Brilliant idea! Thank you for your contribution; we'll review it soon.",
    connections: "Thank you for the introduction! We'll reach out to your connection shortly.",
    treaty_individual: "Thank you for joining the treaty! Your signature has been recorded.",
    treaty_organization: "Thank you for your organization's commitment! The treaty signing is complete.",
    contact: "Your message has been sent successfully! We'll get back to you soon.",
    contactEmail: "Your message has been sent successfully! We'll get back to you soon.", // If this is a direct email contact form
  };

  const onSubmitHandler = async (data: Record<string, any>) => {
    const handler = formHandlers[formType];
    if (!handler) {
      toast({
        title: "Submission Error",
        description: "No submit function found for this form type.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await handler(data); // This will now either succeed or throw an error
      form.reset(); // Reset form only on successful submission

      // --- Display custom success toast message ---
      const successDescription =
        successMessages[formType] || "Your form has been submitted successfully! Thank you.";
      toast({
        title: "Success! 🎉",
        description: successDescription,
        duration: 5000,
      });
    } catch (error: any) {
      // Catch any error thrown by the specific handler or email sending
      console.error("Error during form submission:", error);
      toast({
        title: "Submission Failed",
        description:
          error.message ||
          "An error occurred while submitting your form. Please try again.",
        variant: "destructive",
        duration: 8000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmitHandler)} className="space-y-6">
          {fields.map((field) => (
            <FormField
              key={field.name}
              control={form.control}
              name={field.name}
              rules={field.validation || { required: "This field is required." }}
              render={({ field: rhfField }) => (
                <FormItem>
                  <FormLabel>{field.label}</FormLabel>
                  <FormControl>
                    {field.type === "textarea" ? (
                      <Textarea
                        placeholder={field.placeholder}
                        {...rhfField}
                        rows={6}
                        className="text-left" // Changed to left for English
                      />
                    ) : (
                      <Input
                        type={field.type}
                        placeholder={field.placeholder}
                        {...rhfField}
                        className="text-left"
                      />
                    )}
                  </FormControl>
                  <FormMessage className="text-sm text-red-500 text-left" />
                </FormItem>
              )}
            />
          ))}
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </Button>
        </form>
      </Form>
    </>
  );
};

export default DynamicForm;