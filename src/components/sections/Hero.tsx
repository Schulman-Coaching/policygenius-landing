"use client";

import Link from "next/link";
import { INSURANCE_TYPES } from "@/lib/constants";
import { ShieldIcon, HomeIcon, CarIcon, HeartIcon } from "@/components/icons";

const iconMap = {
  shield: ShieldIcon,
  home: HomeIcon,
  car: CarIcon,
  heart: HeartIcon,
};

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-teal-50 via-blue-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 sm:py-24 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-teal-200/30 dark:bg-teal-900/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white tracking-tight animate-fade-in-up">
          The simple way to buy{" "}
          <span className="text-teal-600 dark:text-teal-400">insurance</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
          Compare quotes from America's top insurers and find the perfect coverage for your needs.
        </p>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {INSURANCE_TYPES.map((type, index) => {
            const Icon = iconMap[type.icon as keyof typeof iconMap];
            return (
              <Link
                key={type.id}
                href={`/insurance/${type.id}`}
                className="group block p-6 sm:p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl border-2 border-transparent hover:border-teal-500 transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${200 + index * 100}ms` }}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 rounded-xl bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center group-hover:bg-teal-500 transition-colors duration-300">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-teal-600 dark:text-teal-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {type.id.charAt(0).toUpperCase() + type.id.slice(1)}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
