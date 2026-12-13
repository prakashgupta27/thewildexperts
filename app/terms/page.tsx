import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for booking safaris, stays and transfers with The Wild Experts in Rajasthan.",
  alternates: { canonical: "/terms" },
};

// TODO: have these reviewed and adjusted to your actual booking policy.
const sections = [
  { title: "Bookings", text: "A booking is confirmed only after we confirm availability and you receive our confirmation by WhatsApp, email or phone. Enquiries made through this website are not bookings." },
  { title: "Payments", text: "Prices, advance amounts and payment methods are shared with you before confirmation. Safari permits are issued by the Forest Department and are subject to their rules and fees." },
  { title: "Cancellations & changes", text: "Cancellation and refund terms depend on the safari, stay and permit involved, and are shared with your booking. Permit fees set by the Forest Department may be non-refundable." },
  { title: "Park rules & safety", text: "Guests must follow park rules, the instructions of guides and drivers, and carry a valid ID matching the permit. We may refuse service for unsafe or disrespectful behaviour." },
  { title: "Wildlife sightings", text: "Wildlife is wild. Sightings of leopards, tigers or any animal are never guaranteed, and no refund is due if an animal is not seen." },
  { title: "Changes beyond our control", text: "Park closures, weather, government orders or similar events may change or cancel a safari. We will help you reschedule or offer an alternative where possible." },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms &"
      accent="conditions"
      intro="A short summary of how bookings with The Wild Experts work. Please read it before you book."
      updated="13 December 2026"
      sections={sections}
    />
  );
}
