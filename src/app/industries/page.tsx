import ContentPage from "@/components/ContentPage";
import { industries } from "@/data/siteContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Industries We Serve",
  description:
    "BRISK adapts cybersecurity programs and digital products to the risks and requirements of finance, healthcare, technology, government, retail, and more.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <ContentPage
      eyebrow="INDUSTRIES WE SERVE"
      title="Built for regulated, high-stakes environments."
      intro="BRISK adapts its security controls and digital products to the specific risk profile, regulatory requirements, and operational realities of your sector. The threats and compliance requirements are different, so is our approach."
      cards={industries}
      cta={{
        title: "Don't see your sector?",
        body: "BRISK works with businesses across industries. Tell us about your environment and we'll explain how we'd approach it.",
        label: "Talk to Us",
      }}
    />
  );
}