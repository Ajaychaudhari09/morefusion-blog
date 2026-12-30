import React from "react";
import { Metadata } from "next";
import ContactPage from "@/components/features/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | MoreFusion Support",
  description: "Have questions or feedback? Get in touch with the MoreFusion team.",
  alternates: {
    canonical: "https://morefusion.in/contact",
  },
};

export default function Contact() {
  return <ContactPage formAvailable={Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)} />;
}
