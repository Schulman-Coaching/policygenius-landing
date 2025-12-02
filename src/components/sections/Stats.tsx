"use client";

import { STATS } from "@/lib/constants";

export function Stats() {
  return (
    <section className="py-16 sm:py-24 bg-teal-50 dark:bg-teal-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 text-center">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="p-6 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="text-4xl sm:text-5xl lg:text-6xl font-bold text-teal-600 dark:text-teal-400 mb-2">
                {stat.value}
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
