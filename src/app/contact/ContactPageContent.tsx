"use client";

import { ContactForm } from "@/components/forms/ContactForm";
import { MailIcon, PhoneIcon } from "@/components/icons";

export function ContactPageContent() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Have questions? We're here to help. Reach out to our team and we'll get back to you as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm animate-fade-in-up animation-delay-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center">
                    <MailIcon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Email Us</h3>
                    <p className="text-gray-600 dark:text-gray-400">support@policygenius.com</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  We typically respond within 24 hours
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm animate-fade-in-up animation-delay-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center">
                    <PhoneIcon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Call Us</h3>
                    <p className="text-gray-600 dark:text-gray-400">1-855-695-2255</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Mon-Fri 9am-8pm ET, Sat 10am-6pm ET
                </p>
              </div>

              <div className="bg-teal-50 dark:bg-teal-900/30 rounded-2xl p-6 animate-fade-in-up animation-delay-300">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Looking for a quote?
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Get personalized insurance quotes in minutes. Compare options from top insurers.
                </p>
                <a
                  href="/"
                  className="inline-flex items-center text-teal-600 dark:text-teal-400 font-medium hover:underline"
                >
                  Get a free quote →
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8 animate-fade-in-up animation-delay-200">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Send us a message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
