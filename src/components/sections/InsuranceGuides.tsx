"use client";

import Link from "next/link";
import { INSURANCE_TYPES } from "@/lib/constants";
import { ArrowRightIcon, ShieldIcon, HomeIcon, CarIcon, HeartIcon } from "@/components/icons";

const iconMap = {
  shield: ShieldIcon,
  home: HomeIcon,
  car: CarIcon,
  heart: HeartIcon,
};

export function InsuranceGuides() {
  return (
    <section className="py-16 sm:py-24 bg-amber-50/50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Explore our insurance guides
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INSURANCE_TYPES.map((type, index) => {
            const Icon = iconMap[type.icon as keyof typeof iconMap];
            return (
              <Link
                key={type.id}
                href={`/insurance/${type.id}`}
                className="group block p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center group-hover:bg-teal-500 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-teal-600 dark:text-teal-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {type.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {type.shortDesc}
                    </p>
                    <span className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 font-medium group-hover:gap-3 transition-all">
                      Learn more
                      <ArrowRightIcon className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
