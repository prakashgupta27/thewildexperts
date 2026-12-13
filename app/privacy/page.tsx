import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Wild Experts collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

// TODO: have this reviewed, and update it if you add analytics or a booking backend.
const sections = [
  { title: "What we collect", text: "Only what you share with us: your name, phone number, email, travel dates, group size and any details needed for safari permits, such as ID information." },
  { title: "How we use it", text: "To answer your enquiry, book your safari permits, stays and transfers, and contact you about your trip. We do not sell your information." },
  { title: "Sharing", text: "We share details only with those needed to deliver your trip, such as the Forest Department for permits, and the stays and drivers you book with us." },
  { title: "WhatsApp & email", text: "The enquiry form on this site does not store your data; it opens WhatsApp or your email app with your message. Those services handle your message under their own privacy policies." },
  { title: "Keeping it safe", text: "We keep your information only as long as needed for your booking and legal records, and take reasonable care to protect it." },
  { title: "Your choices", text: "You can ask us at any time to see, correct or delete the personal information we hold about you." },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy"
      accent="policy"
      intro="We respect your privacy. Here is, in short, what we collect and how we use it."
      updated="13 December 2026"
      sections={sections}
    />
  );
}
