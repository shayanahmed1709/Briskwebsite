import ContentPage from "@/components/ContentPage";
import HowItWorks from "@/components/HowItWorks";
import { threatMonitors } from "@/data/siteContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Threat Intelligence",
  description:
    "BRISK threat intelligence monitors dark web activity, threat actors, malware, brand impersonation, and indicators of compromise.",
  path: "/threat-intelligence",
});

export default function ThreatIntelligencePage() {
  return (
    <>
      <ContentPage
        eyebrow="THREAT INTELLIGENCE"
        title="See the attack. Stop it. Prove it."
        intro="Our AI agents watch every signal, correlate IOCs in milliseconds, and execute containment playbooks before an analyst opens the ticket. BRISK gives your organization advance warning of attacks targeting your industry, brand, and systems - before they reach your perimeter."
        cards={threatMonitors}
        cta={{
          title: "Know before they strike.",
          body: "Book a threat briefing with our intelligence team. We'll show you what threat actors are doing in your industry.",
          label: "Book a Threat Briefing",
        }}
      />
      <HowItWorks />
    </>
  );
}