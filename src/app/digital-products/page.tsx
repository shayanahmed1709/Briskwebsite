import ContentPage from "@/components/ContentPage";
import { digitalProductServices } from "@/data/siteContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Digital Product Development",
  description:
    "BRISK builds secure web and mobile applications, POS systems, custom software, AI agents, business automation, and API integrations.",
  path: "/digital-products",
});

export default function DigitalProductsPage() {
  return (
    <ContentPage
      eyebrow="DIGITAL PRODUCTS DIVISION"
      title="What are we building for you?"
      intro="From apps and custom software to point-of-sale systems and automation, BRISK builds digital products that are fast, secure, and built to scale. Every product we ship comes with security baked in, not bolted on."
      cards={digitalProductServices}
      cta={{
        title: "Have an idea? Let's build it.",
        body: "Tell us what you're trying to build. We'll scope it, estimate it, and show you how we'd approach it - no commitment required. Email brisk.protect@gmail.com or call 03175988177.",
        label: "Start a Project",
      }}
    />
  );
}