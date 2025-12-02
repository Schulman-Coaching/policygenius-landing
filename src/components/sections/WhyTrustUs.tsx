"use client";

import { ToolsIcon, UsersIcon, CheckIcon, LockIcon } from "@/components/icons";

const features = [
  {
    icon: ToolsIcon,
    title: "Smart tools",
    description:
      "Our proprietary technology makes it easy to compare personalized quotes and policies from top-rated insurers side by side.",
  },
  {
    icon: UsersIcon,
    title: "Human support",
    description:
      "Our team of licensed experts is here to answer questions, handle paperwork, and help you make decisions with confidence.",
  },
  {
    icon: CheckIcon,
    title: "Fully independent",
    description:
      "We work for you — not for the insurance companies. From exploring coverage options to making policy adjustments as your life changes, we're your advocate at every step.",
  },
  {
    icon: LockIcon,
    title: "Secure & private",
    description:
      "Your security is our priority. We use bank-level encryption to protect your personal information.",
  },
];

export function WhyTrustUs() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Why trust us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group p-6 sm:p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-white dark:hover:bg-gray-700 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center mb-5 group-hover:bg-teal-500 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-teal-600 dark:text-teal-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
