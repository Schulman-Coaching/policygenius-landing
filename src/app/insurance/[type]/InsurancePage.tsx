"use client";

import { ShieldIcon, HomeIcon, CarIcon, HeartIcon, CheckIcon } from "@/components/icons";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Newsletter } from "@/components/sections/Newsletter";
import { FAQ } from "@/components/sections/FAQ";

interface InsuranceType {
  id: string;
  name: string;
  description: string;
  shortDesc: string;
  icon: string;
  color: string;
  features: readonly string[];
}

interface InsurancePageProps {
  insuranceType: InsuranceType;
}

const iconMap = {
  shield: ShieldIcon,
  home: HomeIcon,
  car: CarIcon,
  heart: HeartIcon,
};

const colorMap = {
  teal: "from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900",
  blue: "from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900",
  orange: "from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900",
  purple: "from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900",
};

const iconColorMap = {
  teal: "bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400",
  blue: "bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400",
  orange: "bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400",
  purple: "bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400",
};

export function InsurancePage({ insuranceType }: InsurancePageProps) {
  const Icon = iconMap[insuranceType.icon as keyof typeof iconMap];
  const gradientClass = colorMap[insuranceType.color as keyof typeof colorMap];
  const iconColorClass = iconColorMap[insuranceType.color as keyof typeof iconColorMap];

  return (
    <>
      {/* Hero Section */}
      <section className={`relative bg-gradient-to-br ${gradientClass} py-16 sm:py-24`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Content */}
            <div className="animate-fade-in-up">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${iconColorClass} mb-6`}>
                <Icon className="w-8 h-8" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                {insuranceType.name}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                {insuranceType.description}. Compare quotes from top insurers and find the perfect coverage for your needs.
              </p>

              {/* Features List */}
              <ul className="space-y-4">
                {insuranceType.features.map((feature, index) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 animate-fade-in-up"
                    style={{ animationDelay: `${200 + index * 100}ms` }}
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center">
                      <CheckIcon className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Quote Form */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8 animate-fade-in-up animation-delay-200">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Get Your Free Quote
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Fill out the form below and we'll provide personalized quotes within 24 hours.
              </p>
              <QuoteForm insuranceType={insuranceType.id} />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why choose Policygenius for {insuranceType.name.toLowerCase()}?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We make it easy to find the right coverage at the right price.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Compare top insurers", description: "We partner with the nation's leading insurance companies to bring you the best options." },
              { title: "Expert guidance", description: "Our licensed advisors help you understand your options and make informed decisions." },
              { title: "No pressure, ever", description: "Take your time. We're here to help when you're ready, with no sales pressure." },
            ].map((item, index) => (
              <div
                key={item.title}
                className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <Newsletter />
    </>
  );
}
