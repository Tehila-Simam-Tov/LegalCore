import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { ChevronLeft } from "lucide-react";

type FormValues = {
  title: string;
  description: string;
  link?: string;
  document?: FileList;
};

export const AddLinkOrDocumentPage: React.FC = () => {
  const navigate = useNavigate();
  const form = useForm<FormValues>();
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);

      if (data.link) {
        formData.append("link", data.link);
      }

      if (data.document && data.document.length > 0) {
        formData.append("document", data.document[0]);
      }

      const response = await fetch("/api/content/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to upload content");

      setSubmitSuccess("Link or document added successfully!");
      form.reset();
    } catch (error: any) {
      setSubmitError(error.message || "Error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="max-w-xl mx-auto p-6 bg-card/80 rounded-lg shadow-md space-y-6 text-white mb-20"
      >
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold mb-4">Add Link / Document</h1>
          <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
        </div>

        <FormField
          control={form.control}
          name="title"
          rules={{ required: "Title is required" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Title..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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
                  placeholder="Describe the content"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="link"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Link (optional)</FormLabel>
              <FormControl>
                <Input placeholder="https://..." {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="document"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload Document (optional)</FormLabel>
              <FormControl>
                <input
                  type="file"
                  onChange={(e) => field.onChange(e.target.files)}
                  className="text-white"
                />
              </FormControl>
            </FormItem>
          )}
        />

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
          {loading ? "Saving..." : "Save"}
        </Button>
      </form>
    </Form>
  );
};
