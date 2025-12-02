"use client";

import { REVIEWS } from "@/lib/constants";
import { StarIcon } from "@/components/icons";

export function Reviews() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Join our millions of happy shoppers
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} filled className="w-5 h-5 text-amber-400" />
              ))}
            </div>
            <span className="text-lg font-semibold text-teal-600 dark:text-teal-400">
              4.7/5 based on thousands of reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {REVIEWS.map((review, index) => (
            <div
              key={review.author}
              className="p-6 sm:p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <StarIcon key={i} filled className="w-4 h-4 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                "{review.quote}"
              </p>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {review.author}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {review.date}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 font-medium hover:underline"
          >
            See all reviews →
          </a>
        </div>
      </div>
    </section>
  );
}
