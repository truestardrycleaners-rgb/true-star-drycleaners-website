import type { Metadata } from "next";
import { BrandPositioning } from "@/components/sections/BrandPositioning";
import { FabricEducation } from "@/components/sections/FabricEducation";
import { FaqPreview } from "@/components/sections/FaqPreview";
import { FinalCtaBanner } from "@/components/sections/FinalCtaBanner";
import { HeroSection } from "@/components/sections/HeroSection";
import { LocalDestination } from "@/components/sections/LocalDestination";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { PromiseStrip } from "@/components/sections/PromiseStrip";
import { ReviewsOrAssurance } from "@/components/sections/ReviewsOrAssurance";
import { ServiceShowcase } from "@/components/sections/ServiceShowcase";
import { WhyChooseBand } from "@/components/sections/WhyChooseBand";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Specialist Dry Cleaners in South Delhi | Chhattarpur & Sultanpur",
  description:
    "True Star Dry Cleaners offers specialist dry cleaning, shoe cleaning, and fabric care—garments, sneakers, leather shoes, curtains, soft toys, sofas, and blankets—at Mandi Road, Sultanpur, opposite DLF Gate No. 3, New Delhi 110030.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PromiseStrip />
      <BrandPositioning />
      <ServiceShowcase />
      <FabricEducation />
      <WhyChooseBand />
      <ProcessTimeline />
      <LocalDestination />
      <ReviewsOrAssurance />
      <PricingPreview />
      <FaqPreview />
      <FinalCtaBanner />
    </>
  );
}
