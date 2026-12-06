import type { Metadata } from "next";
import { ContactPageClient } from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Get in Touch",
  description:
    "For private feasts, group virundhus, and general enquiries, our hospitality team in Madurai is ready to assist.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
