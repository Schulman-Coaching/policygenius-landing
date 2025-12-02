import { Metadata } from "next";
import { ContactPageContent } from "./ContactPageContent";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with our team. We're here to help with any questions about insurance coverage, quotes, or policies.",
  openGraph: {
    title: `Contact Us | ${SITE_CONFIG.name}`,
    description: "Get in touch with our team. We're here to help with any questions about insurance.",
    url: `${SITE_CONFIG.url}/contact`,
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
