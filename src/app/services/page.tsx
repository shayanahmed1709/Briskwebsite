import ContentPage from "@/components/ContentPage";
import { cybersecurityServices } from "@/data/siteContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Cybersecurity Services",
  description:
    "Explore BRISK cybersecurity services: SOC, penetration testing, threat intelligence, incident response, cloud security, compliance, and more.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <ContentPage
      eyebrow="CYBERSECURITY DIVISION"
      title="Defense that covers every layer."
      intro="From your perimeter to your endpoints, cloud, and code, BRISK builds and operates security programs that stop threats before they become breaches."
      cards={cybersecurityServices}
      cta={{
        href: "/book-assessment",
        title: "Not sure where to start?",
        body: "Book a free 30-minute security assessment. We'll review your current posture and identify your biggest risks - no commitment required. Contact brisk.protect@gmail.com or call 03175988177.",
        label: "Book Free Assessment",
        secondaryLabel: "Email us at brisk.protect@gmail.com",
        secondaryHref: "mailto:brisk.protect@gmail.com",
      }}
    />
  );
}