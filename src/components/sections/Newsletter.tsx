"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MailIcon, CheckIcon } from "@/components/icons";
import { validateEmail } from "@/lib/utils";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsLoading(false);
    setIsSuccess(true);
    setEmail("");
  };

  return (
    <section className="py-16 sm:py-24 bg-teal-600 dark:bg-teal-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <MailIcon className="w-12 h-12 mx-auto mb-6 text-teal-200" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Stay informed about insurance
          </h2>
          <p className="text-lg text-teal-100 mb-8 max-w-2xl mx-auto">
            Get tips, guides, and the latest news on insurance delivered straight to your inbox.
          </p>

          {isSuccess ? (
            <div className="flex items-center justify-center gap-3 text-white bg-teal-700 dark:bg-teal-800 p-6 rounded-xl max-w-md mx-auto">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <CheckIcon className="w-5 h-5" />
              </div>
              <span className="text-lg font-medium">
                Thanks for subscribing!
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={error}
                    className="bg-white dark:bg-gray-900"
                  />
                </div>
                <Button
                  type="submit"
                  isLoading={isLoading}
                  className="bg-gray-900 hover:bg-gray-800 text-white sm:flex-shrink-0"
                >
                  Subscribe
                </Button>
              </div>
              <p className="mt-4 text-sm text-teal-200">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
