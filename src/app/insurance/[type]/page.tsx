import { Metadata } from "next";
import { notFound } from "next/navigation";
import { INSURANCE_TYPES, SITE_CONFIG } from "@/lib/constants";
import { InsurancePage } from "./InsurancePage";

interface Props {
  params: Promise<{ type: string }>;
}

export async function generateStaticParams() {
  return INSURANCE_TYPES.map((type) => ({
    type: type.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  const insuranceType = INSURANCE_TYPES.find((t) => t.id === type);

  if (!insuranceType) {
    return { title: "Not Found" };
  }

  return {
    title: `${insuranceType.name} - Get a Free Quote`,
    description: `${insuranceType.description}. Compare ${insuranceType.name.toLowerCase()} quotes from top insurers and find the perfect coverage for your needs.`,
    openGraph: {
      title: `${insuranceType.name} | ${SITE_CONFIG.name}`,
      description: insuranceType.description,
      url: `${SITE_CONFIG.url}/insurance/${type}`,
    },
  };
}

export default async function Page({ params }: Props) {
  const { type } = await params;
  const insuranceType = INSURANCE_TYPES.find((t) => t.id === type);

  if (!insuranceType) {
    notFound();
  }

  return <InsurancePage insuranceType={insuranceType} />;
}
