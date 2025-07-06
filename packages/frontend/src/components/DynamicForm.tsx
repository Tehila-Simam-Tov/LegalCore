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
import { toast } from "sonner";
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
  const defaultValues = Object.fromEntries(fields.map(f => [f.name, ""]));
const form = useForm({ defaultValues });
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // פונקציות שליחה (מקוצרות כאן, לא שיניתי אותן למעט reset)
  const handleContactSubmit = async (data: Record<string, any>) => {
    // const { error } = await supabase.from("contact_submissions").insert({
    //   first_name: data.firstName,
    //   last_name: data.lastName,
    //   email: data.email,
    //   organization: data.organization || null,
    //   message: data.message,
    // });
    // if (error) {
    //   toast.error("Failed to send message. Please try again.");
    // } else {
    //   toast.success("Message sent successfully! We'll get back to you soon.");
    // }
     alert("Message sent successfully! We'll get back to you soon.");
     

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
      toast.error("Failed to submit the introduction. Please try again.");
    } else {
      toast.success("Thank you for the introduction!");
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
      toast.error("Failed to submit your offer. Please try again.");
    } else {
      toast.success("Thank you for your offer!");
    }
  };
  const handleTreatyIndividualSubmit = async (data: Record<string, any>) => {
    setIsSubmitting(true);
    const { error } = await supabase.from("atj_treaty_signatories").insert({
      name: data.name,
      country: data.country,
      type: "individual",
    });
    setIsSubmitting(false);
    if (error) {
      toast.error("שגיאה בחתימה על האמנה. נסה/י שוב מאוחר יותר.");
    } else {
      toast.success("החתימה הושלמה! תודה על הצטרפותך.");
      navigate("/atj-treaty");
    }
  };
  const handleTreatyOrganizationSubmit = async (data: Record<string, any>) => {
    setIsSubmitting(true);
    const { error } = await supabase.from("atj_treaty_signatories").insert({
      name: data.name,
      country: data.country,
      type: "organization",
      representative_name: data.representative_name,
      representative_title: data.representative_title,
    });
    setIsSubmitting(false);
    if (error) {
      toast.error("Error signing the agreement. Please try again later.");
    } else {
      toast.success("Thank you for the organization's commitment!");
    }
  };
  const handleContactEmailSubmit = async (data: Record<string, any>) => {
    // data.preventDefault();
    await axios.post("http://localhost:3001/api/contact", data);
    alert("Message sent successfully!");
  };
  const handleProblemsSubmit = async (data: Record<string, any>) => {
    const { error } = await supabase.from("problem_contributions").insert({
      name: data.name,
      email: data.email,
      problem_area: data.problemArea,
      description: data.description,
    });
    if (error) {
      toast.error("Failed to submit the problem.");
    } else {
      toast.success("Thank you for highlighting this problem!");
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
      toast.error("Failed to submit your idea.");
    } else {
      toast.success("Thank you for your brilliant idea!");
    }
  };
  const formHandlers: Record<string, (data: Record<string, any>) => Promise<void>> = {
    time: handleTimeSubmit,
    problems: handleProblemsSubmit,
    ideas: handleIdeasSubmit,
    connections: handleConnectionsSubmit,
    treaty_individual: handleTreatyIndividualSubmit,
    treaty_organization: handleTreatyOrganizationSubmit,
    contactEmail: handleContactEmailSubmit,
    contact: handleContactSubmit,
  };
  const onSubmitHandler = async (data: Record<string, any>) => {
    const handler = formHandlers[formType];
    console.log(handler,data);
    
    if (handler) {
      try {
        await handler(data);
        form.reset(); // :white_check_mark: ריקון השדות לאחר שליחה
      } catch (error) {
        toast.error("אירעה שגיאה בשליחת הטופס.");
      }
    } else {
      toast.error("לא נמצאה פונקציית שליחה לטופס הזה.");
    }
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmitHandler)} className="space-y-6">
        {fields.map((field) => (
          <FormField
            key={field.name}
            control={form.control}
            name={field.name}
            rules={field.validation || { required: "This field is required." }} // :white_check_mark: דרישת חובה אם לא סופקה
            render={({ field: rhfField }) => (
              <FormItem>
                <FormLabel>{field.label}</FormLabel>
                <FormControl>
                  {field.type === "textarea" ? (
                    <Textarea
                      placeholder={field.placeholder}
                      {...rhfField}
                      rows={6}
                      className="text-right"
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
          {isSubmitting ? "שולח..." : "שלח"}
        </Button>
      </form>
    </Form>
  );
};
export default DynamicForm;
