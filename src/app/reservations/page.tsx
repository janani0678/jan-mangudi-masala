import type { Metadata } from "next";
import { ReservationsPageClient } from "./ReservationsPageClient";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve your table for morning tiffin, long banana-leaf virundhu lunches, or lantern-lit dinners at Mangudi Masala in Madurai.",
};

export default function ReservationsPage() {
  return <ReservationsPageClient />;
}
