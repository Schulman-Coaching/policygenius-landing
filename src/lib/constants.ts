export const SITE_CONFIG = {
  name: "Policygenius",
  description: "The simple way to buy insurance. Compare quotes from America's top insurers.",
  url: "https://policygenius.com",
  ogImage: "/og-image.png",
  links: {
    twitter: "https://twitter.com/policygenius",
    facebook: "https://facebook.com/policygenius",
  },
};

export const INSURANCE_TYPES = [
  {
    id: "life",
    name: "Life Insurance",
    description: "Protect your family's financial future",
    shortDesc: "Everything you need to know about life insurance",
    icon: "shield",
    color: "teal",
    features: [
      "Term life insurance",
      "Whole life insurance",
      "Universal life insurance",
      "No medical exam options",
    ],
  },
  {
    id: "home",
    name: "Home Insurance",
    description: "Protect your biggest investment",
    shortDesc: "Your homeowners insurance questions, answered",
    icon: "home",
    color: "blue",
    features: [
      "Homeowners insurance",
      "Renters insurance",
      "Condo insurance",
      "Flood insurance",
    ],
  },
  {
    id: "auto",
    name: "Auto Insurance",
    description: "Get the coverage you need at the right price",
    shortDesc: "Ins and outs of financially protecting your vehicle",
    icon: "car",
    color: "orange",
    features: [
      "Liability coverage",
      "Collision coverage",
      "Comprehensive coverage",
      "Uninsured motorist",
    ],
  },
  {
    id: "disability",
    name: "Disability Insurance",
    description: "Protect your income if you can't work",
    shortDesc: "Answers to your disability insurance questions",
    icon: "heart",
    color: "purple",
    features: [
      "Short-term disability",
      "Long-term disability",
      "Individual policies",
      "Group policies",
    ],
  },
] as const;

export const STATS = [
  { value: "30M+", label: "shoppers served" },
  { value: "$90B", label: "of life insurance sold" },
  { value: "24/7", label: "help from experts" },
];

export const REVIEWS = [
  {
    quote: "I had a very good experience using Policygenius. They did most of the heavy lifting and made everything super easy. They sent me timely reminders which were helpful. I would 100% recommend using them.",
    author: "Rahul",
    date: "December 14th",
    rating: 5,
  },
  {
    quote: "Policygenius made the process easy to navigate. The representatives were helpful and attentive to my questions. They were persistent in trying to help me find the best insurance for my current life goals.",
    author: "Kimberly",
    date: "February 2nd",
    rating: 5,
  },
  {
    quote: "This was an easy and simple process. It was not stressful at all. All of my questions were answered. I felt seen and listened to throughout the process. If you are on the fence don't be you will not regret the decision.",
    author: "Karen",
    date: "April 13th",
    rating: 5,
  },
];

export const FAQ_ITEMS = [
  {
    question: "How is Policygenius different from other insurance sites?",
    answer: "Policygenius is an insurance marketplace, not an insurance company. (That means we sell policies, we don't underwrite them.) There's no shortage of companies out there offering fast or easy insurance coverage, but we think a marketplace is the best way to compare them all — and Policygenius combines that marketplace experience with online tools, an expansive educational library, and guidance from real, licensed humans to help you get covered with confidence.",
  },
  {
    question: "How does Policygenius make money?",
    answer: "We're an independent insurance broker, so we get paid a commission by insurance companies for each sale. Insurance commissions are already built into the price of an insurance policy, so you're not paying any extra for working with us to buy a policy. Our compensation on any particular purchase may vary depending on a number of factors, including the type and size of product, the insurer, and the volume of business we have with an insurer, but we don't push for or give preference to any one insurer over another because of the commission. We're here to fight for you, not for ourselves.",
  },
  {
    question: "Is Policygenius licensed?",
    answer: "Yes! All insurance brokers are required by law to be licensed in each state they do business.",
  },
  {
    question: "Is Policygenius a corporate affiliate of any insurance company?",
    answer: "No. We're an independent insurance broker, which means that we're not owned by an insurance company, nor do we own one. Instead, we sell insurance policies from multiple insurers without bias or favor toward any of them. It's important to us that we help you find the right insurance policy for your needs — not which company you buy it from.",
  },
  {
    question: "Is it cheaper to buy insurance through Policygenius?",
    answer: "Insurance rates are regulated by law, which means that no company, broker, or agent can offer you a discount on a policy. That doesn't mean you can't find ways to save money, though! Each insurer calculates risk differently, and they all strive to offer policies at competitive prices. That's why Policygenius helps you compare quotes from multiple companies in one place: to make it easy to spot potential savings.",
  },
];
