import ContentPage from "@/components/ContentPage";
import { companyFacts } from "@/data/siteContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About BRISK",
  description:
    "Learn about BRISK's mission, values, founder, and cybersecurity and digital product divisions.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <ContentPage
      eyebrow="OUR STORY"
      title="Security and technology, built for businesses that can't afford to fail."
      intro="BRISK was founded with one belief: every business, regardless of size or sector, deserves enterprise-grade protection and world-class digital products. We close the gap between security companies that don't build software and development teams that don't understand security."
      sectionItemsTone="light"
      sections={[
        {
          title: "Our Mission",
          body: "To make intelligent cybersecurity and high-quality digital products accessible to every business - protecting what they've built and building what comes next.",
        },
        {
          title: "Our Vision",
          body: "A world where no business loses to a cyberattack or outdated software, and where the team that protects your systems can also build them.",
        },
        {
          title: "Our Values",
          items: [
            "Speed - Threats move fast. So do we. Response in minutes, not hours.",
            "Transparency - No jargon or black boxes. We show you what we do and why.",
            "Ownership - We treat your business as if it were our own.",
            "Excellence - Every line of code, alert, and delivery is held to a high standard.",
          ],
        },
        {
          title: "Shayan Ahmed - Founder & CEO",
          body: "Shayan founded BRISK with a conviction that businesses shouldn't have to choose between security and speed. With a background in full-stack development, AI automation, and digital product delivery, he leads BRISK's engineering and product strategy.",
          items: [
            "4+ years in software development and digital product delivery",
            "Specialized in business automation, POS systems, and AI-driven workflows",
            "Served clients across Pakistan and internationally",
          ],
        },
        {
          title: "Company Facts",
          items: companyFacts.map(([label, value]) => `${label}: ${value}`),
        },
        {
          title: "Technology Partners",
          body: "Strategic tools and platforms we build on and around:",
          items: ["AWS", "Cloudflare", "OpenAI", "Vercel", "Microsoft Azure", "Google Cloud"],
        },
      ]}
      quote={{
        text: "I started BRISK because I kept seeing the same problem: businesses were either unprotected or under-served by their technology. We built BRISK to fix both - at the same time.",
        attribution: "Shayan Ahmed, Founder",
      }}
      cta={{
        title: "Let's talk about your business.",
        body: "Whether you're looking to secure your operations or build something new, start with a conversation.",
        label: "Contact Us",
      }}
    />
  );
}