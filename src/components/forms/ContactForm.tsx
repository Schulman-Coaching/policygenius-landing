"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { CheckIcon } from "@/components/icons";
import { validateEmail, validatePhone, formatPhoneNumber } from "@/lib/utils";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!validateEmail(formData.email)) newErrors.email = "Please enter a valid email";
    if (formData.phone && !validatePhone(formData.phone)) newErrors.phone = "Please enter a valid phone number";
    if (!formData.subject) newErrors.subject = "Please select a subject";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.length < 10) newErrors.message = "Message must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSuccess(true);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    updateField("phone", formatted);
  };

  if (isSuccess) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center">
          <CheckIcon className="w-8 h-8 text-teal-600 dark:text-teal-400" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Message Sent!</h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          Thank you for reaching out. Our team will get back to you within 1-2 business days.
        </p>
        <Button
          className="mt-6"
          variant="outline"
          onClick={() => { setIsSuccess(false); setFormData(initialFormData); }}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="Full Name" value={formData.name} onChange={(e) => updateField("name", e.target.value)} error={errors.name} placeholder="John Doe" />
        <Input label="Email" type="email" value={formData.email} onChange={(e) => updateField("email", e.target.value)} error={errors.email} placeholder="john@example.com" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="Phone (Optional)" type="tel" value={formData.phone} onChange={handlePhoneChange} error={errors.phone} placeholder="(555) 555-5555" />
        <Select label="Subject" value={formData.subject} onChange={(e) => updateField("subject", e.target.value)} error={errors.subject} placeholder="Select a subject" options={[{ value: "general", label: "General Inquiry" }, { value: "quote", label: "Quote Question" }, { value: "policy", label: "Policy Support" }, { value: "claims", label: "Claims Assistance" }, { value: "feedback", label: "Feedback" }]} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Message</label>
        <textarea
          value={formData.message}
          onChange={(e) => updateField("message", e.target.value)}
          rows={5}
          placeholder="How can we help you?"
          className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-offset-0 resize-none ${errors.message ? "border-red-500 focus:ring-red-500 focus:border-red-500" : "border-gray-300 dark:border-gray-700 focus:ring-teal-500 focus:border-teal-500"}`}
        />
        {errors.message && <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.message}</p>}
      </div>
      <Button type="submit" isLoading={isLoading} size="lg" className="w-full sm:w-auto">Send Message</Button>
    </form>
  );
}
