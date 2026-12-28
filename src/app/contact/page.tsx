import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email Udit Awasthi for internships, junior roles, or collaborations.",
};

export default function ContactPage() {
  return <ContactView />;
}
