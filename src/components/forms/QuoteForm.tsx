"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { CheckIcon, ArrowRightIcon } from "@/components/icons";
import { validateEmail, validatePhone, validateZipCode, formatPhoneNumber } from "@/lib/utils";

interface QuoteFormProps {
  insuranceType: string;
  onSuccess?: () => void;
}

type FormStep = 1 | 2 | 3;

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  zipCode: string;
  dateOfBirth: string;
  gender: string;
  coverageAmount?: string;
  propertyType?: string;
  vehicleYear?: string;
  employmentStatus?: string;
}

const initialFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  zipCode: "",
  dateOfBirth: "",
  gender: "",
  coverageAmount: "",
  propertyType: "",
  vehicleYear: "",
  employmentStatus: "",
};

export function QuoteForm({ insuranceType, onSuccess }: QuoteFormProps) {
  const [step, setStep] = useState<FormStep>(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep1 = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!validateEmail(formData.email)) newErrors.email = "Please enter a valid email";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    else if (!validatePhone(formData.phone)) newErrors.phone = "Please enter a valid 10-digit phone number";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.zipCode) newErrors.zipCode = "Zip code is required";
    else if (!validateZipCode(formData.zipCode)) newErrors.zipCode = "Please enter a valid zip code";
    if (!formData.dateOfBirth) newErrors.dateOfBirth = "Date of birth is required";
    if (!formData.gender) newErrors.gender = "Please select a gender";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (insuranceType === "life" && !formData.coverageAmount) newErrors.coverageAmount = "Please select a coverage amount";
    if (insuranceType === "home" && !formData.propertyType) newErrors.propertyType = "Please select a property type";
    if (insuranceType === "auto" && !formData.vehicleYear) newErrors.vehicleYear = "Please enter your vehicle year";
    if (insuranceType === "disability" && !formData.employmentStatus) newErrors.employmentStatus = "Please select your employment status";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleBack = () => {
    if (step > 1) setStep((step - 1) as FormStep);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSuccess(true);
    onSuccess?.();
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    updateField("phone", formatted);
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8 animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center">
          <CheckIcon className="w-8 h-8 text-teal-600 dark:text-teal-400" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
          Quote Request Submitted!
        </h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          Thank you, {formData.firstName}! We'll review your information and get back to you with personalized quotes within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                s <= step ? "bg-teal-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500"
              }`}
            >
              {s < step ? <CheckIcon className="w-4 h-4" /> : s}
            </div>
            {s < 3 && (
              <div className={`w-12 h-0.5 mx-1 ${s < step ? "bg-teal-600" : "bg-gray-200 dark:bg-gray-700"}`} />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="First Name" value={formData.firstName} onChange={(e) => updateField("firstName", e.target.value)} error={errors.firstName} placeholder="John" />
              <Input label="Last Name" value={formData.lastName} onChange={(e) => updateField("lastName", e.target.value)} error={errors.lastName} placeholder="Doe" />
            </div>
            <Input label="Email" type="email" value={formData.email} onChange={(e) => updateField("email", e.target.value)} error={errors.email} placeholder="john@example.com" />
            <Input label="Phone Number" type="tel" value={formData.phone} onChange={handlePhoneChange} error={errors.phone} placeholder="(555) 555-5555" />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <Input label="Zip Code" value={formData.zipCode} onChange={(e) => updateField("zipCode", e.target.value)} error={errors.zipCode} placeholder="12345" maxLength={10} />
            <Input label="Date of Birth" type="date" value={formData.dateOfBirth} onChange={(e) => updateField("dateOfBirth", e.target.value)} error={errors.dateOfBirth} />
            <Select label="Gender" value={formData.gender} onChange={(e) => updateField("gender", e.target.value)} error={errors.gender} placeholder="Select your gender" options={[{ value: "male", label: "Male" }, { value: "female", label: "Female" }, { value: "other", label: "Other" }]} />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5 animate-fade-in">
            {insuranceType === "life" && (
              <Select label="Coverage Amount" value={formData.coverageAmount || ""} onChange={(e) => updateField("coverageAmount", e.target.value)} error={errors.coverageAmount} placeholder="Select coverage amount" options={[{ value: "100000", label: "$100,000" }, { value: "250000", label: "$250,000" }, { value: "500000", label: "$500,000" }, { value: "1000000", label: "$1,000,000" }, { value: "2000000", label: "$2,000,000+" }]} />
            )}
            {insuranceType === "home" && (
              <Select label="Property Type" value={formData.propertyType || ""} onChange={(e) => updateField("propertyType", e.target.value)} error={errors.propertyType} placeholder="Select property type" options={[{ value: "single-family", label: "Single Family Home" }, { value: "condo", label: "Condo/Townhouse" }, { value: "multi-family", label: "Multi-Family" }, { value: "rental", label: "Rental Property" }]} />
            )}
            {insuranceType === "auto" && (
              <Input label="Vehicle Year" value={formData.vehicleYear || ""} onChange={(e) => updateField("vehicleYear", e.target.value)} error={errors.vehicleYear} placeholder="2024" maxLength={4} />
            )}
            {insuranceType === "disability" && (
              <Select label="Employment Status" value={formData.employmentStatus || ""} onChange={(e) => updateField("employmentStatus", e.target.value)} error={errors.employmentStatus} placeholder="Select employment status" options={[{ value: "employed", label: "Employed Full-Time" }, { value: "part-time", label: "Employed Part-Time" }, { value: "self-employed", label: "Self-Employed" }, { value: "business-owner", label: "Business Owner" }]} />
            )}
            <p className="text-sm text-gray-500 dark:text-gray-400">
              By submitting, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        )}

        <div className="flex justify-between mt-8">
          {step > 1 ? (
            <Button type="button" variant="outline" onClick={handleBack}>Back</Button>
          ) : (
            <div />
          )}
          {step < 3 ? (
            <Button type="button" onClick={handleNext}>
              Continue <ArrowRightIcon className="w-4 h-4" />
            </Button>
          ) : (
            <Button type="submit" isLoading={isLoading}>Get My Quotes</Button>
          )}
        </div>
      </form>
    </div>
  );
}
